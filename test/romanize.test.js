const test = require("node:test");
const assert = require("node:assert/strict");
const { romanize } = require("../src/voice/romanize");
const {
  languageCatalog,
  languageCode,
  languageInstructions,
  whisperLanguage,
  quickCommand,
  romanizedBase,
} = require("../src/voice/languages");

test("native-script replies are shown in Latin letters", () => {
  assert.equal(romanize("யூடியூப் திறந்தேன்", "ta"), "YouTube thirandhen");
  assert.equal(romanize("அகம் பாதி", "ta"), "agam paadhi");
  assert.equal(romanize("பந்து", "ta"), "pandhu");
  assert.equal(romanize("పని జరుగుతోంది", "te"), "pani jarugutondi");
  assert.equal(romanize("മലയാളം", "ml"), "malayaalam");
  assert.equal(romanize("ಕನ್ನಡ", "kn"), "kannada");
  assert.equal(romanize("ಮುಗಿದಿದೆ.", "kn"), "mugidide.");
});

test("native digits become ordinary digits", () => {
  assert.equal(romanize("௧௨", "ta"), "12");
  assert.equal(romanize("౧౨", "te"), "12");
});

test("text without the script is left exactly as it was", () => {
  for (const code of ["ta", "te", "ml", "kn"]) {
    for (const text of ["Done", "Paused · You took control", "", "café 日本"])
      assert.equal(romanize(text, code), text);
    assert.equal(romanize(undefined, code), undefined);
  }
  assert.equal(romanize("தமிழ்", "te"), "தமிழ்");
  assert.equal(romanize("தமிழ்", "xx"), "தமிழ்");
});

test("Tanglish, Tenglish, Manglish and Kanglish are language choices", () => {
  const names = {
    "ta-Latn": ["Tanglish", "Tamil", "ta"],
    "te-Latn": ["Tenglish", "Telugu", "te"],
    "ml-Latn": ["Manglish", "Malayalam", "ml"],
    "kn-Latn": ["Kanglish", "Kannada", "kn"],
  };
  for (const [id, [label, language, base]] of Object.entries(names)) {
    assert.equal(languageCode(id), id);
    assert.equal(whisperLanguage(id), base);
    assert.equal(romanizedBase(id), base);
    const entry = languageCatalog().find((l) => l.id === id);
    assert.equal(entry.label, label);
    assert.equal(entry.native, label);
    const rule = languageInstructions(id);
    assert.match(rule, new RegExp(language + ", English or " + label));
    assert.match(rule, /Latin/);
    assert.match(rule, new RegExp("never in the " + language + " script"));
  }
  assert.equal(romanizedBase("en"), undefined);
});

test("Hinglish is no longer a language choice", () => {
  assert.equal(languageCode("hi-Latn"), "auto");
  assert.equal(
    languageCatalog().some((l) => /hinglish/i.test(l.label)),
    false,
  );
});

test("native and English quick commands work in each Latin-script choice", () => {
  assert.deepEqual(quickCommand("கீழே உருட்டு", "ta-Latn"), {
    action: "scroll",
    dy: 600,
  });
  assert.deepEqual(quickCommand("కిందికి స్క్రోల్ చేయి", "te-Latn"), {
    action: "scroll",
    dy: 600,
  });
  assert.deepEqual(quickCommand("scroll down", "ml-Latn"), {
    action: "scroll",
    dy: 600,
  });
});
