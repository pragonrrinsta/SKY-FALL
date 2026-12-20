# Architecture

Everything the app runs lives in `src/`. Each folder has one job.

| Folder | What it holds |
| --- | --- |
| `src/main/` | App startup (`main.js`), settings, permissions, updates, login, window bounds, tray presence |
| `src/ai/` | Conversation, planning, providers, workflows |
| `src/ai/clients/` | One file per AI provider (OpenAI, Gemini, DeepSeek, OpenRouter, Codex, local models) |
| `src/voice/` | Speech, wake word, languages, translation text, Whisper |
| `src/desktop/` | Desktop actions: commands, browser tabs, pointing, state, `controls/` and `headless/` |
| `src/windows/<name>/` | One folder per window (bar, overlay, coach, helper, setup, menu, island, pulse, cryopod, review) with its HTML, CSS, JS and preload together |
| `src/ui/` | Shared styles and scripts: tokens, brand, HUD, motion |
| `src/cryopod/` | The Cryopod mode |
| `src/platform/windows/` | Windows code: PowerShell scripts, `wake.json`, controls, app discovery |
| `src/platform/mac/`, `src/platform/linux/` | macOS and Linux code |
| `scripts/build/`, `checks/`, `dev/`, `windows/` | Build, verification, developer and Windows launch-test scripts |
| `test/` | Test suite (`npm test`) |

Rules worth knowing:

- `wake.json` must stay next to `wake.ps1`; the script reads it directly.
- A window named `x` must live at `src/windows/x/x.html`, because `windowFor("x")` builds that path.
- After moving files, run `npm run check:references` to catch broken paths.
