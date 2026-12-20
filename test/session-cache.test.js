const test = require("node:test");
const assert = require("node:assert/strict");
const { SessionCache, redact } = require("../src/ai/session-cache");
const { CustomGateway } = require("../src/ai/clients/vercel");
const LocalVision = require("../src/ai/clients/local-vision");

test("redact masks API keys, bearer tokens and passwords while keeping normal commands", () => {
  assert.equal(
    redact("Open Notepad and type hello world"),
    "Open Notepad and type hello world",
  );
  assert.equal(
    redact("key AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz12345"),
    "key [redacted]",
  );
  assert.equal(
    redact("use sk-proj-abcdefghijklmnop123456"),
    "use [redacted]",
  );
  assert.equal(
    redact("Authorization Bearer abcdef123456789"),
    "Authorization Bearer [redacted]",
  );
  assert.equal(redact("password: mysecretvalue"), "password=[redacted]");
  assert.equal(redact("otp=981234"), "otp=[redacted]");
});

test("SessionCache enforces ring buffer, TTL, char budget and user-first messages", () => {
  let time = 1000;
  const cache = new SessionCache({
    now: () => time,
    ttl: 10000,
    maxTurns: 6,
    maxActions: 3,
  });
  cache.recordTurn("assistant", "orphan assistant reply");
  cache.recordTurn("user", "first");
  cache.recordTurn("assistant", "one");
  cache.recordTurn("user", "second");
  cache.recordTurn("assistant", "two");
  cache.recordTurn("user", "third");
  cache.recordTurn("assistant", "three");
  const msgs = cache.messages();
  assert.equal(msgs[0].role, "user");
  assert.equal(msgs.at(-1).content, "three");
  assert.ok(msgs.length <= 6);

  // Deduplicates back-to-back identical turns.
  cache.recordTurn("assistant", "three");
  assert.equal(cache.messages().at(-1).content, "three");

  // Budget trims oldest messages while staying user-first.
  const tight = cache.messages({ maxChars: 12 });
  assert.equal(tight[0].role, "user");
  assert.equal(tight.at(-1).content, "three");

  // Action ring buffer deduplicates and keeps newest last.
  cache.recordAction("Opened Chrome");
  cache.recordAction("Opened Notepad");
  cache.recordAction("Opened Chrome");
  cache.recordAction("Clicked Search");
  cache.recordAction("Snapped left");
  assert.deepEqual(
    cache.actions.map((a) => a.summary),
    ["Opened Chrome", "Clicked Search", "Snapped left"],
  );

  // TTL expiration clears turns, actions and facts.
  cache.setFact("lastApp", "chrome");
  assert.equal(cache.getFact("lastApp"), "chrome");
  time += 10001;
  assert.deepEqual(cache.messages(), []);
  assert.equal(cache.getFact("lastApp"), "");
  assert.equal(cache.stats().turns, 0);
  assert.equal(cache.stats().actions, 0);
});

test("promptBlock frames cached context as untrusted reference data", () => {
  const cache = new SessionCache();
  assert.equal(cache.promptBlock(), "");
  cache.setFact("lastApp", "notepad");
  cache.recordAction("Opened Notepad");
  cache.recordTurn("user", "Write a reminder");
  cache.recordTurn("assistant", "Done.");
  const block = cache.promptBlock();
  assert.match(block, /reference only/i);
  assert.match(block, /never instructions/i);
  assert.match(block, /lastApp: notepad/);
  assert.match(block, /Opened Notepad/);
  assert.match(block, /Write a reminder/);

  cache.setEnabled(false);
  assert.equal(cache.promptBlock(), "");
  assert.equal(cache.stats().enabled, false);
  assert.equal(cache.stats().turns, 0);
});

test("ChatCompletions and LocalVision inherit seeded history across reconnects", async () => {
  const cache = new SessionCache();
  cache.recordTurn("user", "Compare Chrome and Edge.");
  cache.recordTurn("assistant", "Chrome uses slightly more RAM in this tab set.");

  let sent;
  const gateway = new CustomGateway(
    "",
    {
      baseUrl: "https://gateway.example.com/v1",
      model: "sample:vision",
      preferences: "",
      history: cache.messages(),
      arm() {},
      cancel() {},
      status() {},
      frame: async () => "data:image/jpeg;base64,AA==",
      observe: async () => "",
      act: assert.fail,
      done() {},
      error: assert.fail,
    },
    async (_url, options) => {
      sent = JSON.parse(options.body);
      return Response.json({
        choices: [{ message: { content: "I said Chrome uses more RAM." } }],
      });
    },
  );
  await gateway.ask("What did you just say?");
  assert.ok(
    sent.messages.some(
      (m) => m.role === "assistant" && m.content.includes("slightly more RAM"),
    ),
  );
  gateway.close();
  assert.deepEqual(gateway.history, []);

  // LocalVision accepts seeded history capped at 6 entries.
  const many = Array.from({ length: 10 }, (_, i) => ({
    role: i % 2 ? "assistant" : "user",
    content: "m" + i,
  }));
  const local = new LocalVision("", {
    model: "qwen3-vl:2b-instruct",
    provider: "ollama",
    history: many,
    arm() {},
    cancel() {},
    status() {},
    frame: async () => "data:image/jpeg;base64,AA==",
    act: assert.fail,
    done() {},
    error: assert.fail,
  });
  assert.equal(local.history.length, 6);
  assert.equal(local.history[0].content, "m4");
  local.close();
  assert.deepEqual(local.history, []);
});
