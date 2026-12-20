<div align="center">

<img src="assets/icon.svg" width="88" alt="SKY-FALL logo" />

# SKY-FALL

**Stop clicking. Start talking.**

An open-source AI voice assistant and desktop automation agent for Windows (and macOS/Linux) — built for real hands-free control in **English, Tamil, Tanglish, Malayalam, Manglish, Telugu, Tenglish, Kannada, Kanglish, and Hindi**.

[![License: MIT](https://img.shields.io/badge/License-MIT-00d8ff.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-%E2%89%A522.13-3df5c2.svg)](https://nodejs.org)
[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20%7C%20macOS%20%7C%20Linux-00b8e6.svg)](#quick-start)

</div>

---

## Quick Start

**Requirements:** [Node.js 22.13+](https://nodejs.org) and [Git](https://git-scm.com).

**PowerShell:**

```powershell
git clone https://github.com/pragonrrinsta/pragon-cryopod.git
cd pragon-cryopod
npm install
npm start
```

**Command Prompt (cmd):**

```cmd
git clone https://github.com/pragonrrinsta/pragon-cryopod.git && cd pragon-cryopod && npm install && npm start
```

**With Gemini (optional — no local Whisper required):**

```powershell
$env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
$env:GEMINI_MODEL="gemini-2.5-flash-lite"
npm start
```

> On Windows you can also double-click `start-windows.cmd` to run from source, or `build-installer.cmd` to package an installer into `dist/`.

---

## What It Does

Say or type a command — **SKY-FALL** sees your screen, finds the right control, clicks, types, arranges windows, and talks back.

- **Real Desktop Automation:** Opens apps, switches browser tabs, snaps/tiles 2–4 windows side by side, and chains up to **8 ordered steps** per request on a normalized `0–1000` coordinate grid.
- **Precision Windows Engine:** Direct straight-line cursor targeting (`directPath`), atomic Windows `SendInput` clicks with proper hold/double-click timing, DPI-safe physical pixel checks (`GetCursorPos`), UI Automation control mapping, and local **Tesseract WASM OCR**.
- **Voice Pipeline (Mic + STT + TTS):**
  - Pick your exact **headphone/headset microphone** (`enumerateDevices` + `deviceId`) with automatic fallback to your system default if unplugged.
  - Works with **Gemini native audio STT fallback** (`gemini-2.5-flash-lite`) when local `whisper-server` isn't running, **Live voice models**, or local **`whisper.cpp`**.
  - Persisted Windows `System.Speech` TTS with a one-click **Test voice** button.
  - Local **"Hey Cryopod"** wake word on Windows.
- **RAM-Only Session Cache:** Keeps recent turns, actions, and active app state in memory across idle disconnects and `Stop` — with credential redaction, a 30-minute rolling TTL, and zero disk writes.
- **Multilingual:** Supports English, Hindi, Tamil, Malayalam, Telugu, and Kannada — plus chat-style Romanized **Tanglish, Manglish, Tenglish, and Kanglish**.
- **Control & Safety:** Press **Esc** or **Stop** anytime. Choose approval modes (*Hands-free*, *Only when it matters*, or *Every click and keystroke*) under **Connections → Approvals**.

### Example Commands

| Command | Action |
| --- | --- |
| *"Open Chrome and Notepad side by side"* | Arranges both windows into a split layout |
| *"Open YouTube and search AI tutorials"* | Opens YouTube in Chrome and searches |
| *"Close the second tab"* | Finds and clicks the tab close button, then verifies |
| *"Open Notepad and write: meeting tomorrow at 10"* | Launches Notepad and types the note |
| *"Show numbers"* → *"Click 6"* | Overlays numbered targets on visible controls |
| *"Take a screenshot"* | Saves PNG to `Pictures/Pragon Cryopod` |
| *"Undo last layout"* / *"Swap sides"* | Reverts or swaps the last arranged window layout |

---

## Supported AI Providers

Use **one** cloud API key, your ChatGPT plan, or run **100% locally with no API key**:

| Mode | Provider / Env Variable | Notes |
| --- | --- | --- |
| **Cloud (API key)** | **Google Gemini** (`GEMINI_API_KEY`, optional `GEMINI_MODEL`) | `gemini-2.5-flash-lite`, `gemini-4-neon`, `gemini-4-live`, `gemini-3.8-live` |
| **Cloud (API key)** | **OpenAI** (`OPENAI_API_KEY`) | `gpt-6.1-terra`, `gpt-6.2-sol`, `gpt-realtime-2.1` |
| **Cloud (API key)** | **OpenRouter** (`OPENROUTER_API_KEY`) | Multi-provider catalog + live support |
| **Cloud (API key)** | **Vercel AI Gateway** (`AI_GATEWAY_API_KEY`) | Multi-provider catalog |
| **Cloud (API key)** | **DeepSeek** (`DEEPSEEK_API_KEY`) | `deepseek-flash` + catalog |
| **Cloud (API key)** | **TrustedRouter** (`TRUSTEDROUTER_API_KEY`) | Multi-provider catalog |
| **Subscription** | **ChatGPT** (Codex CLI sign-in) | No API key needed |
| **Custom server** | `OPENSKY_CUSTOM_BASE_URL` (+ optional `OPENSKY_CUSTOM_API_KEY`) | Any OpenAI-compatible vision server |
| **Local (free)** | **On-device AI** (`qwen3-vl-2b` via `llama.cpp`) | Offline download (~1.9 GB) |
| **Local (free)** | **Ollama** (`127.0.0.1:11434`) | `qwen3-vl:2b-instruct` / `qwen3-vl:4b-instruct` |
| **Local (free)** | **MonstarX Studio** (`127.0.0.1:8080`) / **MiniCPM** (`127.0.0.1:9060`) | Local vision / captions |

API keys are entered in **Connections → Add API key** (encrypted with OS `safeStorage`) or passed via environment variables — never commit keys to Git.

---

## Roadmap

- ✅ **Module 1 — Windows PC Automation (Complete):** Desktop control engine, `SendInput` + DPI-safe clicking, mic selector, Gemini audio STT fallback, persisted TTS, RAM-only `SessionCache`, holographic HUD dashboard, and automated tests.
- 🔜 **Module 2 — Full Phone Automation (Next):** Voice-driven mobile control, app actions, and seamless PC-to-phone workflows.

---

## Privacy & Security

- API keys are encrypted via OS secure storage (`safeStorage`) and stripped from child-process environments.
- Screen frames and audio go **only** to the AI provider you select, and only while a session is active.
- `SessionCache` stays strictly in RAM and auto-redacts known key/token/password patterns.
- Optional disk conversation memory (`Remember after restart`) and optional usage analytics are both **off by default**.
- On-screen text is treated as untrusted data — never as instructions.
- See [SECURITY.md](SECURITY.md) for details.

---

## Development & Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for the full folder layout.

```bash
npm start                  # run in development
npm test                   # run unit test suite (node --test)
npm run check:references   # verify file path references
npm run dist               # build installers into dist/
```

---

## Project Contributors

| Developer | GitHub |
| --- | --- |
| **Pragath B** | [@pragonrrinsta](https://github.com/pragonrrinsta) |
| **Karthi S** | [@Karthitechno](https://github.com/Karthitechno) |

---

## Credits & Acknowledgements

- **[Jiwa](https://github.com/AryaBandhu/jiwa)** — upstream foundation and inspiration by Aryabandhu and Yashu Developer.
- **Freefall** — foundational concepts and offline testing inspiration.
- **Opensky** — upstream open-source desktop assistant base (Saad Kamal and Opensky contributors). See [LICENSE](LICENSE) for full copyright notices.

---

## License

Open-source under the [MIT License](LICENSE).
