<div align="center">

<img src="assets/icon.svg" width="96" alt="Pragon Cryopod logo" />

# Pragon Cryopod

**Speak. It gets done.**

Control your desktop in **English, Hindi, Tamil, Telugu, Malayalam or Kannada**, including chat-style **Tanglish, Tenglish, Manglish and Kanglish**. Ask Pragon Cryopod to open an app, type a note or scroll through a page while you keep your hands free.

[![Download for Windows](https://img.shields.io/badge/Download-Windows-2563eb?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Windows-Setup.exe)
[![Download for Mac](https://img.shields.io/badge/Download-Mac%20(Apple%20silicon)-111111?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Mac-AppleSilicon.dmg)

<img src="media/cryopod-demo.gif" width="1000" alt="Pragon Cryopod responds to Notepad kholo, then types Kal 10 baje team meeting hai into a new note." />

<sub>Animated demo · Open Notepad and type a meeting reminder in Hindi · <a href="media/hero.png">Static preview</a></sub>

</div>

## About the creator

**PRAGATH B** · Creator & Developer of PRAGON CRYOPOD

> "I don't rant about problems, I design solutions."

I'm Pragath B, an AI developer, technology enthusiast, researcher and resourceful innovator who likes turning ambitious ideas into practical technology. I learn without ego, think beyond limitations and build things that help people.

**Core strengths:** Strategist · Polymath · Resourceful Innovator · Curiosist · Leader

**Areas of interest:** AI and AI agents · software and web development · automation and intelligent systems · UI/UX innovation · emerging technologies · research and experimentation · product development

**My approach:** I research and understand a problem before building, and I focus on practical innovation, independent development and continuous improvement.

*Pragon Cryopod: Beyond Time. Beyond Limits.*

## Run on Windows

1. Install [Node.js](https://nodejs.org) 20 or newer.
2. Double-click `start-windows.cmd` to run the app from source, or `build-installer.cmd` to build the installer.
3. Or from a terminal: `npm install`, then `npm start`.

The Windows-specific code (PowerShell scripts, controls and app discovery) lives in `src/platform/windows/`. See [ARCHITECTURE.md](ARCHITECTURE.md) for the full layout.

## Download

| Platform | File | Notes |
| --- | --- | --- |
| **Windows 10/11** (64-bit) | [Pragon-Cryopod-Windows-Setup.exe](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Windows-Setup.exe) | Installer. Adds Pragon Cryopod to the Start menu. |
| **Windows** (portable) | [Pragon-Cryopod-Windows-Portable.zip](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Windows-Portable.zip) | Unzip anywhere and run `Pragon Cryopod.exe`. No install. |
| **macOS** (Apple silicon) | [Pragon-Cryopod-Mac-AppleSilicon.dmg](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Mac-AppleSilicon.dmg) | Open the disk image and drag Pragon Cryopod to Applications. |

All versions are on the [Releases page](https://github.com/AryaBandhu/jiwa/releases).

### What's new in v0.8.0

Pragon Cryopod can follow up to eight supported steps in order, show progress and remember recent requests. See the [0.8.0 command guide](releases/v0.8.0.md) for examples and privacy settings.

- **Smart mouse** previews a click and returns the pointer to its starting position when you leave the mouse alone. Turn it off under **Voice** to keep the pointer at the target.
- **Voice follow-ups** understand “thoda aur” after scrolling and “dono ko side by side laga do” after opening two apps.
- **Window layouts** arrange two to four windows. Try “Chrome and Notepad side by side”, “tile Chrome windows”, “swap sides” or “undo last layout”.
- On **Mac**, **Control + Space** shows or hides the floating bar. Check **Voice** for shortcut conflicts. Optional double Space still controls the voice session.

### Updates in v0.6.2

- The floating bar appears when you open Pragon Cryopod. Its shortcut hint fades after two seconds. Use the **Floating bar** switch in the sidebar or the shortcut shown on Home to show or hide the bar.
- On Windows, closing Pragon Cryopod also removes its taskbar preview. The extra blank preview is gone.
- Try *“Paint kholo aur usko left side mein laga do”* on Windows. Pragon Cryopod can open more installed apps, move the current window and check where it landed. Some apps require more than half the screen.
- Say *“Close the second tab”* in a supported browser. Pragon Cryopod uses the tab’s close button and checks the result. Gemini Live also handles follow-up steps after opening an app.

### Updating Pragon Cryopod

The update icon at the top turns yellow when a new version is available. Click it to download the update and follow the progress bar. Finish any active task before restarting. If automatic installation is unavailable, use the download links above. For the portable edition, extract the new ZIP into a fresh folder.

Gemini Live can now play spoken replies. Open **Voice → Play Gemini Live voice replies** to turn them on or off. On Windows, say *“Hey Cryopod, open Chrome”* for a shortcut, or say *“Hey Cryopod”* and wait for **Listening** before giving a longer request.

### First launch

The Windows build is unsigned and the Mac build is not notarized. Check the source and release before opening. On Mac, drag Pragon Cryopod into Applications. Voice and desktop control need Microphone, Screen Recording and Accessibility permissions.

## What Pragon Cryopod can do

- 🎙️ **Hands-free voice.** Say **"Hey Cryopod"**, **"Hello Cryopod"** or **"Okay Cryopod"**. A soft chime tells you it's listening. Then just talk.
- 🇮🇳 **Indian languages.** *"YouTube kholo aur lofi music search karo"* works as well as *"Open YouTube and search lofi music"*. Pick **Tanglish** (Tamil), **Tenglish** (Telugu), **Manglish** (Malayalam) or **Kanglish** (Kannada) under Settings → Language and replies come back in that language written in Latin letters, the way people type it in chat. Replies heard in the native script are shown in Latin letters too.
- 👀 **Sees your screen.** Pragon Cryopod looks at what's on screen and finds the right button, link or search box by name.
- 🖱️ **Named clicks.** Ask for a visible control by name. Pragon Cryopod checks the target before clicking and can look again if it moves.
- 🙌 **Hands-free by default.** Pragon Cryopod runs routine actions directly. A label found only in a screenshot needs confirmation. Press **Esc** or **Stop** to interrupt. You can change approval settings in **Connections**.
- **Workspaces and plans.** Arrange up to four apps and Chrome sites or follow up to eight supported steps in order. See [examples and recovery options](releases/v0.8.0.md).
- 🧩 **Floating bar.** **Ctrl + Space** is the default shortcut on Windows and Mac. Home shows your active shortcut. Hover over the bar and click **×** to hide it.

## Getting started

1. **Install** Pragon Cryopod from the links above and open it.
2. **Connect an AI.** Go to **Connections → Add API key**. Pragon Cryopod works best with **Gemini Live**: get a key from [Google AI Studio](https://aistudio.google.com/apikey), paste it in and choose a Live model. OpenAI, OpenRouter and other providers work too.
3. **Turn on "Hey Cryopod"** (Windows). Open **Voice**, choose **Start AI voice after wake** and click **Enable "Hey Cryopod"**.
4. **Talk.** Say *"Hey Cryopod"*, wait for the chime, then for example:
   - *"YouTube kholo aur Arijit Singh ke songs chalao"*
   - *"Notepad kholo aur likho: kal meeting 10 baje hai"*
   - *"Is page ko neeche scroll karo"*
   - *"Chrome mein naya tab kholo aur weather search karo"*

## Desktop tasks

On Windows, try *“Notepad kholo aur Chrome kholo”*. Pragon Cryopod can restore an open window before moving to the next command. Type *“phir Notepad kholo”* during the task to queue a follow-up. **Stop** cancels remaining steps. For YouTube and Google, Pragon Cryopod can reuse a Chrome window whose selected tab matches the site.

On Windows and Mac, **Voice → Use Space shortcuts** is optional. Two quick taps can start or stop a live session. One tap mutes or unmutes the microphone while listening. The active app can still receive those spaces. Screen sharing continues while the mic is muted. A Mac with a supported notch can show voice status at the top of the display.

**Connections → Share desktop context with AI** is off by default. When enabled, supported AI requests can include open window titles and up to 12 recent Pragon Cryopod actions from the last 30 minutes. This history stays in memory until it expires, you turn the option off or you quit. Window titles may contain sensitive text. This setting is separate from sharing button names.

**Connections → Conversation memory** keeps up to 16 recent requests, short answers and app names locally for 30 minutes in the current session. **Remember after restart** starts an encrypted history for up to seven days. When both this option and desktop sharing are enabled, supported AI requests can include the last three saved exchanges. **Clear memory** removes the local conversation history. Filters skip common sensitive text but can miss private information.

With Gemini Live, try *"Chrome kholo, Connect pe click karo, phir neeche scroll karo."* Name a window for follow-up commands such as *"Chrome ko left side mein laga do"*, *"Chrome minimize karo"* or *"Chrome band kar de"*. If several Chrome windows are open, Pragon Cryopod uses the active one, otherwise the one you used last. Closing a window respects its save prompts.

Say *"Desktop dikhao"* or *"Windows D dabao"* to show the desktop. Say *"Screenshot lo"* to save a PNG of the primary screen in **Pictures/Pragon Cryopod**. Say *"Screenshot desktop pe save kar do"* for the Desktop or *"Screenshot yahan save karo"* to choose a folder. **Connections → Choose file** selects an existing file. Pragon Cryopod remembers one file until you replace it, clear it or quit. **Clear** leaves the file on disk.

For an existing draft, try *"Screenshot lo, is Gmail draft mein attach karo aur send karo."* For a new message, give the full recipient address, subject and message. Sign in to Gmail in your browser first. Pragon Cryopod works through the visible browser interface. On Windows the attachment action supports the standard browser Open dialog. With a custom picker or on Mac, select the file yourself.

In hands-free mode Pragon Cryopod uploads and sends as soon as you ask, so name the recipient and message clearly. A site can receive the file immediately. A sign-in screen can require your help.

## Screenshots

| Dashboard (dark) | Dashboard (light) |
| --- | --- |
| <img src="media/dashboard-dark.png" alt="Pragon Cryopod dashboard in dark mode" /> | <img src="media/dashboard-light.png" alt="Pragon Cryopod dashboard in light mode" /> |

| Voice settings | Connections |
| --- | --- |
| <img src="media/voice.png" alt="Voice settings with Hey Cryopod" /> | <img src="media/connections.png" alt="AI connections" /> |

| Floating bar | Status cards |
| --- | --- |
| <img src="media/floating-bar.png" alt="Floating bar while clicking" /> | <img src="media/card-listening.png" alt="Listening card" /><br /><img src="media/card-done.png" alt="Done card" /> |

## Privacy and safety

**Optional usage analytics** is off by default. On Windows and macOS, open **Activity → Share usage with Google Analytics** to opt in or out. Google receives a random browser identifier, device and network information, Pragon Cryopod version, approximate active time and counts of app launches, commands, voice starts, provider categories and updates. The separate analytics window never receives your commands, API keys, screenshots, recordings or model responses. Turning this off stops future events and clears local analytics storage. It does not erase events already received by Google. See [Google's privacy policy](https://policies.google.com/privacy).

- **Your API key stays on your computer.** It is encrypted with your operating system's secure storage and never leaves your machine except to talk to the AI provider you chose. It is never part of this repository.
- **Screen and voice** are sent only to your chosen AI provider, and only while a session is running. Close sensitive windows before you start.
- **"Hey Cryopod"** is recognized locally by Windows speech recognition. No audio leaves your computer until you wake Pragon Cryopod.
- **Hands-free acts without asking.** Automatic actions can misinterpret a request or click the wrong control, including Send, uploads and purchases. Pragon Cryopod acts only on what you ask, never on instructions shown on screen. Keep the screen in view, press **Esc** to stop, and use **Connections → Approvals** if you want Pragon Cryopod to ask first.
- Live AI providers charge for usage. Check your provider's pricing.

## Build from source

You need [Node.js 22.13+](https://nodejs.org) and Git.

```bash
git clone https://github.com/AryaBandhu/jiwa.git
cd cryopod
npm ci
npm start            # run Pragon Cryopod in development
npm test             # run the tests
npx electron-builder --win   # build the Windows installer into dist/
```

Mac builds must be made on a Mac (`npx electron-builder --mac`). Releases for both platforms are built automatically by GitHub Actions when a version tag such as `v0.6.2` is pushed. See [.github/workflows/release.yml](.github/workflows/release.yml).

---

<div align="center">

### Made with ❤️ by **Aryabandhu** & **Yashu Developer**

Follow us on Instagram: [**@aru_code**](https://www.instagram.com/aru_code/) · [**@yashudeveloper**](https://www.instagram.com/yashudeveloper/)

<sub>Released under the [MIT License](LICENSE).</sub>

</div>

## Credits and inspiration

This version was restructured by Pragath B. The behavior is the same as the projects that inspired it; only the folder structure changed.

- **Free Fall** inspired the offline "Freefall" test path in `src/cryopod/cryopod.js`.
- **Jiwa** (github.com/AryaBandhu/jiwa) by Aryabandhu and Yashu Developer is the codebase this version builds on.
- Original Opensky work by Saad Kamal and the Opensky contributors.

Their copyright lines stay in [LICENSE](LICENSE) as the MIT license requires.
