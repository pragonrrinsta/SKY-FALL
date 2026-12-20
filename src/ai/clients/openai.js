const { WhisperGateway } = require("./vercel");
const { events } = require("../chat-stream");
const { tool } = require("../../desktop/commands");
const { ready, transcribe } = require("../../main/local-services");

// OpenAI's current models only call tools through the Responses API. The rest
// of a request is the same as for the other services, so translate both ways.
function input(messages) {
  return messages.flatMap((message) => {
    const { role, content } = message;
    if (role === "system") return [];
    if (role === "tool")
      return {
        type: "function_call_output",
        call_id: message.tool_call_id,
        output: content,
      };
    // Replay every item, including encrypted reasoning, in its original order.
    if (message.output) return message.output;
    if (role === "assistant") return { role, content };
    return {
      role,
      content:
        typeof content === "string"
          ? content
          : content.map((part) =>
              part.type === "image_url"
                ? { type: "input_image", image_url: part.image_url.url }
                : { type: "input_text", text: part.text },
            ),
    };
  });
}

async function readResponse(response, signal, onText) {
  let text = "";
  for await (const event of events(response.body, signal)) {
    if (event?.type === "response.output_text.delta") {
      if (typeof event.delta !== "string") break;
      text += event.delta;
      onText?.(text);
    }
    if (
      ["response.failed", "response.incomplete", "error"].includes(event?.type)
    )
      throw Error("The model stream failed.");
    if (event?.type !== "response.completed") continue;
    const output = event.response?.output;
    if (event.response?.status !== "completed" || !Array.isArray(output)) break;
    const calls = output.filter((item) => item?.type === "function_call");
    if (calls.some((call) => call.status && call.status !== "completed")) break;
    const parts = output
      .filter((item) => item?.type === "message")
      .flatMap((item) => (Array.isArray(item.content) ? item.content : []));
    const content = parts
      .filter((part) => part?.type === "output_text")
      .map((part) => part.text)
      .join("");
    const refusal = parts.find((part) => part?.type === "refusal")?.refusal;
    return {
      role: "assistant",
      content: content || refusal || null,
      output,
      ...(calls.length
        ? {
            tool_calls: calls.map((call) => ({
              id: call.call_id,
              type: "function",
              function: { name: call.name, arguments: call.arguments },
            })),
          }
        : {}),
    };
  }
  // The stream ended early. Never act on part of a reply.
  throw Error("The model sent an invalid response.");
}

class OpenAI extends WhisperGateway {
  static label = "OpenAI";
  static endpoint = "https://api.openai.com/v1/responses";
  payload(messages, dialogue) {
    const { name, description, parameters } = tool;
    return {
      model: this.model,
      stream: true,
      // Ask OpenAI not to keep the screenshots and replies.
      store: false,
      reasoning: { effort: "low" },
      parallel_tool_calls: false,
      instructions: messages.find(({ role }) => role === "system")?.content,
      input: input(messages),
      tools: dialogue
        ? undefined
        : [{ type: "function", name, description, parameters, strict: false }],
    };
  }
  read(response, signal, onText) {
    return readResponse(response, signal, onText);
  }
}

// Transcribe a short WAV clip via Gemini's native audio input when local
// whisper-server is unavailable. Only the transcript text is returned.
async function transcribeWithGemini(
  wav,
  model,
  key,
  language,
  request = fetch,
  signal,
) {
  const base64 = typeof wav === "string" ? wav.split(",")[1] : "";
  if (!base64 || !key) return "";
  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model || "gemini-2.5-flash-lite") +
    ":generateContent";
  const hint =
    language && language !== "auto"
      ? ` The speaker is likely using ${language}.`
      : "";
  const response = await request(url, {
    method: "POST",
    redirect: "error",
    signal: signal
      ? AbortSignal.any([signal, AbortSignal.timeout(30000)])
      : AbortSignal.timeout(30000),
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": key,
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            {
              text:
                "Transcribe the spoken audio verbatim. Return only the spoken words with no quotes, labels, or commentary. Preserve English, Tamil, Tanglish, Hindi, Malayalam, Telugu, or Kannada as spoken. If there is no clear speech, return an empty string." +
                hint,
            },
            { inline_data: { mime_type: "audio/wav", data: base64 } },
          ],
        },
      ],
      generationConfig: { temperature: 0, maxOutputTokens: 256 },
    }),
  });
  if (!response.ok)
    throw Error("Gemini speech transcription failed (" + response.status + ").");
  const data = await response.json();
  const text = (data?.candidates?.[0]?.content?.parts || [])
    .map((p) => (typeof p?.text === "string" ? p.text : ""))
    .join("")
    .trim();
  return /^(?:\[.*\]|\(.*\)|""|''|empty|silence)$/i.test(text) ? "" : text;
}

// Google's quick models. Uses local Whisper when available and automatically
// falls back to Gemini native audio transcription when Whisper isn't running.
class Google extends WhisperGateway {
  static stream = true;
  static label = "Google";
  static endpoint =
    "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
  constructor(...args) {
    super(...args);
    this.useGeminiAudio = false;
    this.speech.useLocalTranscription(
      async (audio, signal) => {
        if (!this.useGeminiAudio) {
          try {
            return await transcribe(
              audio,
              this.request,
              signal,
              this.language,
              this.tr,
            );
          } catch (error) {
            if (!this.key || signal?.aborted) throw error;
            this.useGeminiAudio = true;
          }
        }
        return transcribeWithGemini(
          audio,
          this.model,
          this.key,
          this.language,
          this.request,
          signal,
        );
      },
      this.partial && ((text) => this.partial(text)),
      (text) => this.shortcuts.complete(text, this.language),
    );
  }
  async voiceReady() {
    try {
      await ready("whisper", this.request);
      this.useGeminiAudio = false;
    } catch (error) {
      if (!this.key) throw error;
      this.useGeminiAudio = true;
    }
  }
  options() {
    return /^gemini-2\.5-flash-lite/i.test(this.model || "")
      ? {}
      : { reasoning_effort: "low" };
  }
}
module.exports = { OpenAI, Google, input, readResponse, transcribeWithGemini };
