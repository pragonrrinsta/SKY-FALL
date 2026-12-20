<div align="center">

<img src="assets/icon.svg" width="96" alt="Pragon Cryopod logo" />

# Pragon Cryopod

**Speak. It gets done. / பேசுங்கள். வேலை முடிந்துவிடும்.**

A lightweight, easy-to-set-up voice assistant **optimised for Windows**. Control your desktop in **South Indian languages: Tamil, Malayalam, Telugu and Kannada**, or in English, including chat-style **Tanglish, Manglish, Tenglish and Kanglish**. Ask Pragon Cryopod to open an app, type a note or scroll through a page while you keep your hands free.

**விண்டோஸுக்காக மேம்படுத்தப்பட்ட**, எடை குறைந்த, எளிதில் அமைக்கக்கூடிய குரல் உதவியாளர். உங்கள் கணினியை **தென்னிந்திய மொழிகளான தமிழ், மலையாளம், தெலுங்கு, கன்னடம்** அல்லது ஆங்கிலத்தில் கட்டுப்படுத்துங்கள். சாட் பாணி **Tanglish, Manglish, Tenglish, Kanglish** மொழிகளிலும் வேலை செய்யும். கைகளை பயன்படுத்தாமலேயே செயலியைத் திறக்க, குறிப்பு எழுத, பக்கத்தை ஸ்க்ரோல் செய்ய Pragon Cryopod-இடம் சொல்லுங்கள்.

**[English](#english) · [தமிழ்](#தமிழ்)**

</div>

---

## ⚡ Quick start / விரைவுத் தொடக்கம்

**Copy it, paste it in the terminal, press Enter.** / **நகலெடுத்து, டெர்மினலில் ஒட்டி, Enter அழுத்தவும்.**

Open **PowerShell** (press the Windows key, type `powershell`, press Enter) and paste:

```powershell
git clone https://github.com/pragonrrinsta/pragon-cryopod.git; cd pragon-cryopod; npm install; npm start
```

Using **Command Prompt** instead? Paste:

```cmd
git clone https://github.com/pragonrrinsta/pragon-cryopod.git && cd pragon-cryopod && npm install && npm start
```

**You need first:** [Node.js](https://nodejs.org) 22.13 or newer and [Git](https://git-scm.com). Next time, just open the `pragon-cryopod` folder in a terminal and run `npm start`.

**முதலில் தேவை:** [Node.js](https://nodejs.org) 22.13 அல்லது புதியது மற்றும் [Git](https://git-scm.com). அடுத்த முறை `pragon-cryopod` கோப்புறையை டெர்மினலில் திறந்து `npm start` மட்டும் இயக்கினால் போதும்.

---

<a id="english"></a>

# English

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

**Copy and paste to install and start (PowerShell):**

```powershell
npm install; npm start
```

**Command Prompt (cmd):**

```cmd
npm install && npm start
```

Run it from inside the project folder (the one that contains `package.json`). After the first time, `npm start` alone is enough.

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
- **Voice follow-ups** understand "a little more" after scrolling and "put both side by side" after opening two apps.
- **Window layouts** arrange two to four windows. Try "Chrome and Notepad side by side", "tile Chrome windows", "swap sides" or "undo last layout".
- On **Mac**, **Control + Space** shows or hides the floating bar. Check **Voice** for shortcut conflicts. Optional double Space still controls the voice session.

### Updates in v0.6.2

- The floating bar appears when you open Pragon Cryopod. Its shortcut hint fades after two seconds. Use the **Floating bar** switch in the sidebar or the shortcut shown on Home to show or hide the bar.
- On Windows, closing Pragon Cryopod also removes its taskbar preview. The extra blank preview is gone.
- Try *"Open Paint and snap it to the left side"* on Windows. Pragon Cryopod can open more installed apps, move the current window and check where it landed. Some apps require more than half the screen.
- Say *"Close the second tab"* in a supported browser. Pragon Cryopod uses the tab's close button and checks the result. Gemini Live also handles follow-up steps after opening an app.

### Updating Pragon Cryopod

The update icon at the top turns yellow when a new version is available. Click it to download the update and follow the progress bar. Finish any active task before restarting. If automatic installation is unavailable, use the download links above. For the portable edition, extract the new ZIP into a fresh folder.

Gemini Live can now play spoken replies. Open **Voice → Play Gemini Live voice replies** to turn them on or off. On Windows, say *"Hey Cryopod, open Chrome"* for a shortcut, or say *"Hey Cryopod"* and wait for **Listening** before giving a longer request.

### First launch

The Windows build is unsigned and the Mac build is not notarized. Check the source and release before opening. On Mac, drag Pragon Cryopod into Applications. Voice and desktop control need Microphone, Screen Recording and Accessibility permissions.

## What Pragon Cryopod can do

- 🎙️ **Hands-free voice.** Say **"Hey Cryopod"**, **"Hello Cryopod"** or **"Okay Cryopod"**. A soft chime tells you it's listening. Then just talk.
- 🇮🇳 **South Indian languages.** Speak **Tamil, Malayalam, Telugu or Kannada**, or English. *"Open YouTube and search lofi music"* works as well as *"யூடியூப் திறந்து லோஃபி இசை தேடு"* (Tamil), *"യൂട്യൂബ് തുറന്ന് ലോഫി സംഗീതം തിരയൂ"* (Malayalam), *"యూట్యూబ్ తెరిచి లోఫీ మ్యూజిక్ వెతుకు"* (Telugu) or *"ಯೂಟ್ಯೂಬ್ ತೆರೆದು ಲೋಫಿ ಸಂಗೀತ ಹುಡುಕು"* (Kannada). Pick **Tanglish** (Tamil), **Manglish** (Malayalam), **Tenglish** (Telugu) or **Kanglish** (Kannada) under Settings → Language and replies come back in that language written in Latin letters, the way people type it in chat. Replies heard in the native script are shown in Latin letters too.
- 🪶 **Lightweight and Windows-first.** Built for Windows 10/11, with a portable ZIP that needs no install and a short setup that is one copy-and-paste command.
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
   - *"Open YouTube and play Ilaiyaraaja songs"*
   - *"Open Notepad and write: meeting tomorrow at 10"*
   - *"Scroll this page down"*
   - *"Open a new tab in Chrome and search the weather"*
   - *"நோட்பேடைத் திறந்து எழுது: நாளை மீட்டிங் 10 மணிக்கு"*

## Desktop tasks

On Windows, try *"Open Notepad and open Chrome"*. Pragon Cryopod can restore an open window before moving to the next command. Type *"then open Notepad"* during the task to queue a follow-up. **Stop** cancels remaining steps. For YouTube and Google, Pragon Cryopod can reuse a Chrome window whose selected tab matches the site.

On Windows and Mac, **Voice → Use Space shortcuts** is optional. Two quick taps can start or stop a live session. One tap mutes or unmutes the microphone while listening. The active app can still receive those spaces. Screen sharing continues while the mic is muted. A Mac with a supported notch can show voice status at the top of the display.

**Connections → Share desktop context with AI** is off by default. When enabled, supported AI requests can include open window titles and up to 12 recent Pragon Cryopod actions from the last 30 minutes. This history stays in memory until it expires, you turn the option off or you quit. Window titles may contain sensitive text. This setting is separate from sharing button names.

**Connections → Conversation memory** keeps up to 16 recent requests, short answers and app names locally for 30 minutes in the current session. **Remember after restart** starts an encrypted history for up to seven days. When both this option and desktop sharing are enabled, supported AI requests can include the last three saved exchanges. **Clear memory** removes the local conversation history. Filters skip common sensitive text but can miss private information.

With Gemini Live, try *"Open Chrome, click Connect, then scroll down."* Name a window for follow-up commands such as *"Snap Chrome to the left side"*, *"Minimize Chrome"* or *"Close Chrome"*. If several Chrome windows are open, Pragon Cryopod uses the active one, otherwise the one you used last. Closing a window respects its save prompts.

Say *"Show the desktop"* or *"Press Windows D"* to show the desktop. Say *"Take a screenshot"* to save a PNG of the primary screen in **Pictures/Pragon Cryopod**. Say *"Save the screenshot to the Desktop"* for the Desktop or *"Save the screenshot here"* to choose a folder. **Connections → Choose file** selects an existing file. Pragon Cryopod remembers one file until you replace it, clear it or quit. **Clear** leaves the file on disk.

For an existing draft, try *"Take a screenshot, attach it to this Gmail draft and send it."* For a new message, give the full recipient address, subject and message. Sign in to Gmail in your browser first. Pragon Cryopod works through the visible browser interface. On Windows the attachment action supports the standard browser Open dialog. With a custom picker or on Mac, select the file yourself.

In hands-free mode Pragon Cryopod uploads and sends as soon as you ask, so name the recipient and message clearly. A site can receive the file immediately. A sign-in screen can require your help.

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

<a id="தமிழ்"></a>

# தமிழ்

## உருவாக்குநர் பற்றி

**பிரகத் பி (PRAGATH B)** · PRAGON CRYOPOD-இன் உருவாக்குநர்

> "பிரச்சினைகளைப் பற்றி புலம்புவதில்லை, தீர்வுகளை வடிவமைக்கிறேன்."

நான் பிரகத் பி. AI டெவலப்பர், தொழில்நுட்ப ஆர்வலர், ஆராய்ச்சியாளர், வளமான புதுமைப்படைப்பாளர். பெரிய யோசனைகளை நடைமுறைக்கு உதவும் தொழில்நுட்பமாக மாற்றுவது எனக்குப் பிடிக்கும். நான் அகங்காரம் இல்லாமல் கற்கிறேன், எல்லைகளைத் தாண்டி சிந்திக்கிறேன், மக்களுக்கு உதவும் விஷயங்களை உருவாக்குகிறேன்.

**முக்கிய பலங்கள்:** உத்தியாளர் · பல்துறை அறிஞர் · வளமான புதுமைப்படைப்பாளர் · ஆர்வமுள்ள கற்றவர் · தலைவர்

**ஆர்வமுள்ள துறைகள்:** AI மற்றும் AI ஏஜெண்டுகள் · மென்பொருள் மற்றும் இணைய மேம்பாடு · தானியக்கம் மற்றும் அறிவார்ந்த அமைப்புகள் · UI/UX புதுமை · வளர்ந்து வரும் தொழில்நுட்பங்கள் · ஆராய்ச்சி மற்றும் பரிசோதனை · தயாரிப்பு மேம்பாடு

**என் அணுகுமுறை:** உருவாக்கும் முன் பிரச்சினையை ஆராய்ந்து புரிந்துகொள்கிறேன். நடைமுறை புதுமை, சுயமான மேம்பாடு, தொடர்ச்சியான முன்னேற்றம் ஆகியவற்றில் கவனம் செலுத்துகிறேன்.

*Pragon Cryopod: காலத்தைத் தாண்டி. எல்லைகளைத் தாண்டி.*

## விண்டோஸில் இயக்குதல்

1. [Node.js](https://nodejs.org) 20 அல்லது அதற்கு மேற்பட்ட பதிப்பை நிறுவவும்.
2. மூலக் குறியீட்டிலிருந்து இயக்க `start-windows.cmd`-ஐ இரட்டை கிளிக் செய்யவும். இன்ஸ்டாலர் உருவாக்க `build-installer.cmd`-ஐ இயக்கவும்.
3. அல்லது டெர்மினலில்: `npm install`, பிறகு `npm start`.

**நிறுவி தொடங்க நகலெடுத்து ஒட்டவும் (PowerShell):**

```powershell
npm install; npm start
```

**Command Prompt (cmd):**

```cmd
npm install && npm start
```

திட்டக் கோப்புறைக்குள் (`package.json` உள்ள கோப்புறை) இதை இயக்கவும். முதல் முறைக்குப் பிறகு `npm start` மட்டும் போதும்.

விண்டோஸுக்கான குறியீடு (PowerShell ஸ்கிரிப்ட்கள், கட்டுப்பாடுகள், செயலிகளைக் கண்டறிதல்) `src/platform/windows/` கோப்புறையில் உள்ளது. முழு அமைப்பிற்கு [ARCHITECTURE.md](ARCHITECTURE.md) பார்க்கவும்.

## பதிவிறக்கம்

| தளம் | கோப்பு | குறிப்புகள் |
| --- | --- | --- |
| **Windows 10/11** (64-bit) | [Pragon-Cryopod-Windows-Setup.exe](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Windows-Setup.exe) | இன்ஸ்டாலர். Start மெனுவில் Pragon Cryopod சேர்க்கப்படும். |
| **Windows** (போர்ட்டபிள்) | [Pragon-Cryopod-Windows-Portable.zip](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Windows-Portable.zip) | எங்கு வேண்டுமானாலும் அன்சிப் செய்து `Pragon Cryopod.exe`-ஐ இயக்கவும். நிறுவல் தேவையில்லை. |
| **macOS** (Apple silicon) | [Pragon-Cryopod-Mac-AppleSilicon.dmg](https://github.com/AryaBandhu/jiwa/releases/latest/download/Pragon-Cryopod-Mac-AppleSilicon.dmg) | டிஸ்க் இமேஜைத் திறந்து Pragon Cryopod-ஐ Applications-க்கு இழுக்கவும். |

அனைத்துப் பதிப்புகளும் [Releases பக்கத்தில்](https://github.com/AryaBandhu/jiwa/releases) உள்ளன.

### v0.8.0-இல் புதியவை

Pragon Cryopod ஆதரிக்கப்படும் எட்டு படிகள் வரை வரிசையாகப் பின்பற்றும், முன்னேற்றத்தைக் காட்டும், சமீபத்திய கோரிக்கைகளை நினைவில் வைக்கும். எடுத்துக்காட்டுகள் மற்றும் தனியுரிமை அமைப்புகளுக்கு [0.8.0 கட்டளை வழிகாட்டி](releases/v0.8.0.md) பார்க்கவும்.

- **ஸ்மார்ட் மவுஸ்** கிளிக்கை முன்னோட்டமிட்டு, நீங்கள் மவுஸைத் தொடாவிட்டால் பாயிண்டரை பழைய இடத்திற்குத் திருப்பும். பாயிண்டர் இலக்கிலேயே இருக்க வேண்டுமெனில் **Voice**-இல் இதை அணைக்கவும்.
- **குரல் தொடர் கட்டளைகள்:** ஸ்க்ரோல் செய்த பிறகு "இன்னும் கொஞ்சம்", இரண்டு செயலிகளைத் திறந்த பிறகு "இரண்டையும் பக்கத்தில் வை" போன்றவற்றைப் புரிந்துகொள்ளும்.
- **சாளர அமைப்புகள்** இரண்டு முதல் நான்கு சாளரங்களை அடுக்கும். "Chrome மற்றும் Notepad பக்கம் பக்கமாக", "Chrome சாளரங்களை டைல் செய்", "பக்கங்களை மாற்று", "கடைசி அமைப்பை செயல்தவிர்" என்று சொல்லிப் பாருங்கள்.
- **Mac**-இல் **Control + Space** மிதக்கும் பட்டியைக் காட்டும் அல்லது மறைக்கும். ஷார்ட்கட் முரண்பாடுகளுக்கு **Voice** பகுதியைப் பார்க்கவும். விருப்பத்தேர்வான இரட்டை Space குரல் அமர்வைத் தொடர்ந்து கட்டுப்படுத்தும்.

### v0.6.2-இல் புதியவை

- Pragon Cryopod-ஐத் திறக்கும்போது மிதக்கும் பட்டி தோன்றும். ஷார்ட்கட் குறிப்பு இரண்டு வினாடிகளில் மறையும். பட்டியைக் காட்ட/மறைக்க பக்கப்பட்டியில் உள்ள **Floating bar** ஸ்விட்சையோ Home-இல் காட்டப்படும் ஷார்ட்கட்டையோ பயன்படுத்தவும்.
- விண்டோஸில் Pragon Cryopod-ஐ மூடினால் அதன் டாஸ்க்பார் முன்னோட்டமும் நீக்கப்படும். கூடுதல் வெற்று முன்னோட்டம் இனி இல்லை.
- விண்டோஸில் *"Paint-ஐத் திறந்து இடது பக்கம் வை"* என்று சொல்லிப் பாருங்கள். நிறுவப்பட்ட கூடுதல் செயலிகளைத் திறக்கவும், தற்போதைய சாளரத்தை நகர்த்தவும், அது எங்கு சென்றது என்று சரிபார்க்கவும் முடியும். சில செயலிகளுக்குத் திரையின் பாதிக்கு மேல் இடம் தேவைப்படும்.
- ஆதரிக்கப்படும் உலாவியில் *"இரண்டாவது டேப்பை மூடு"* என்று சொல்லுங்கள். டேப்பின் மூடு பொத்தானைப் பயன்படுத்தி முடிவைச் சரிபார்க்கும். செயலியைத் திறந்த பின் வரும் தொடர் படிகளையும் Gemini Live கையாளும்.

### Pragon Cryopod-ஐப் புதுப்பித்தல்

புதிய பதிப்பு வந்தால் மேலே உள்ள புதுப்பிப்பு ஐகான் மஞ்சள் நிறமாக மாறும். அதைக் கிளிக் செய்து புதுப்பிப்பைப் பதிவிறக்கி, முன்னேற்றப் பட்டியைப் பின்தொடரவும். மறுதொடக்கம் செய்யும் முன் நடப்பில் உள்ள பணிகளை முடிக்கவும். தானியங்கி நிறுவல் கிடைக்காவிட்டால் மேலே உள்ள பதிவிறக்க இணைப்புகளைப் பயன்படுத்தவும். போர்ட்டபிள் பதிப்பிற்குப் புதிய ZIP-ஐ புதிய கோப்புறையில் எக்ஸ்ட்ராக்ட் செய்யவும்.

Gemini Live இப்போது பேசும் பதில்களை ஒலிக்கும். இதை இயக்க/நிறுத்த **Voice → Play Gemini Live voice replies** என்பதைத் திறக்கவும். விண்டோஸில் ஷார்ட்கட்டாக *"Hey Cryopod, Chrome-ஐத் திற"* என்று சொல்லலாம். நீண்ட கோரிக்கைக்கு *"Hey Cryopod"* என்று சொல்லி **Listening** வரும் வரை காத்திருந்து பிறகு பேசவும்.

### முதல் முறை தொடங்குதல்

விண்டோஸ் பதிப்பு கையொப்பமிடப்படாதது (unsigned), Mac பதிப்பு notarize செய்யப்படாதது. திறக்கும் முன் மூலக் குறியீட்டையும் வெளியீட்டையும் சரிபார்க்கவும். Mac-இல் Pragon Cryopod-ஐ Applications-க்கு இழுக்கவும். குரல் மற்றும் கணினிக் கட்டுப்பாட்டிற்கு Microphone, Screen Recording, Accessibility அனுமதிகள் தேவை.

## Pragon Cryopod என்ன செய்யும்

- 🎙️ **கைகள் இல்லாத குரல் கட்டுப்பாடு.** **"Hey Cryopod"**, **"Hello Cryopod"** அல்லது **"Okay Cryopod"** என்று சொல்லுங்கள். மெல்லிய ஒலி கேட்டால் அது கேட்டுக்கொண்டிருக்கிறது என்று அர்த்தம். பிறகு சாதாரணமாகப் பேசுங்கள்.
- 🇮🇳 **தென்னிந்திய மொழிகள்.** **தமிழ், மலையாளம், தெலுங்கு, கன்னடம்** அல்லது ஆங்கிலத்தில் பேசலாம். *"Open YouTube and search lofi music"* என்பதைப் போலவே *"யூடியூப் திறந்து லோஃபி இசை தேடு"* (தமிழ்), *"യൂട്യൂബ് തുറന്ന് ലോഫി സംഗീതം തിരയൂ"* (மலையாளம்), *"యూట్యూబ్ తెరిచి లోఫీ మ్యూజిక్ వెతుకు"* (தெலுங்கு), *"ಯೂಟ್ಯೂಬ್ ತೆರೆದು ಲೋಫಿ ಸಂಗೀತ ಹುಡುಕು"* (கன்னடம்) ஆகியவையும் வேலை செய்யும். Settings → Language-இல் **Tanglish** (தமிழ்), **Manglish** (மலையாளம்), **Tenglish** (தெலுங்கு) அல்லது **Kanglish** (கன்னடம்) தேர்ந்தெடுத்தால், மக்கள் சாட்டில் தட்டச்சு செய்வது போலவே லத்தீன் எழுத்துகளில் பதில்கள் வரும். தாய்மொழி எழுத்தில் கேட்கும் பதில்கள் லத்தீன் எழுத்துகளிலும் காட்டப்படும்.
- 🪶 **எடை குறைந்தது, விண்டோஸுக்கு முன்னுரிமை.** Windows 10/11-க்காக உருவாக்கப்பட்டது. நிறுவல் தேவையில்லாத போர்ட்டபிள் ZIP உண்டு. அமைப்பு ஒரே நகலெடுத்து-ஒட்டும் கட்டளையில் முடியும்.
- 👀 **உங்கள் திரையைப் பார்க்கும்.** திரையில் உள்ளதைப் பார்த்து, சரியான பொத்தான், இணைப்பு அல்லது தேடல் பெட்டியைப் பெயர் மூலம் கண்டுபிடிக்கும்.
- 🖱️ **பெயர் சொல்லி கிளிக்.** தெரியும் கட்டுப்பாட்டின் பெயரைச் சொல்லுங்கள். கிளிக் செய்யும் முன் இலக்கைச் சரிபார்க்கும், அது நகர்ந்தால் மீண்டும் தேடும்.
- 🙌 **இயல்பாகவே கைகள் இல்லாத முறை.** வழக்கமான செயல்களை நேரடியாகச் செய்யும். ஸ்கிரீன்ஷாட்டில் மட்டும் கண்டறியப்பட்ட லேபிளுக்கு உறுதிப்படுத்தல் தேவை. இடைநிறுத்த **Esc** அல்லது **Stop** அழுத்தவும். ஒப்புதல் அமைப்புகளை **Connections**-இல் மாற்றலாம்.
- **பணியிடங்களும் திட்டங்களும்.** நான்கு செயலிகள் மற்றும் Chrome தளங்களை அடுக்கலாம், அல்லது ஆதரிக்கப்படும் எட்டு படிகள் வரை வரிசையாகச் செய்யலாம். [எடுத்துக்காட்டுகளும் மீட்பு வழிகளும்](releases/v0.8.0.md) பார்க்கவும்.
- 🧩 **மிதக்கும் பட்டி.** விண்டோஸ் மற்றும் Mac-இல் இயல்பான ஷார்ட்கட் **Ctrl + Space**. தற்போதைய ஷார்ட்கட் Home-இல் காட்டப்படும். பட்டியின் மேல் வந்து **×** கிளிக் செய்தால் மறையும்.

## தொடங்குவது எப்படி

1. மேலே உள்ள இணைப்புகளிலிருந்து Pragon Cryopod-ஐ **நிறுவி** திறக்கவும்.
2. **AI-ஐ இணைக்கவும்.** **Connections → Add API key** என்பதற்குச் செல்லவும். **Gemini Live** உடன் சிறப்பாக வேலை செய்யும்: [Google AI Studio](https://aistudio.google.com/apikey)-வில் key பெற்று ஒட்டி, ஒரு Live மாடலைத் தேர்ந்தெடுக்கவும். OpenAI, OpenRouter மற்றும் பிற வழங்குநர்களும் வேலை செய்யும்.
3. **"Hey Cryopod"-ஐ இயக்கவும்** (விண்டோஸ்). **Voice**-ஐத் திறந்து, **Start AI voice after wake** தேர்ந்தெடுத்து, **Enable "Hey Cryopod"** கிளிக் செய்யவும்.
4. **பேசுங்கள்.** *"Hey Cryopod"* என்று சொல்லி ஒலிக்காகக் காத்திருந்து, பிறகு எடுத்துக்காட்டாக:
   - *"யூடியூப் திறந்து இளையராஜா பாடல்களை இயக்கு"*
   - *"நோட்பேடைத் திறந்து எழுது: நாளை மீட்டிங் 10 மணிக்கு"*
   - *"இந்தப் பக்கத்தைக் கீழே ஸ்க்ரோல் செய்"*
   - *"குரோமில் புதிய டேப் திறந்து வானிலை தேடு"*
   - *"YouTube open pannu, lofi music search pannu"* (Tanglish)

## கணினிப் பணிகள்

விண்டோஸில் *"Notepad-ஐத் திற, Chrome-ஐயும் திற"* என்று சொல்லிப் பாருங்கள். அடுத்த கட்டளைக்குச் செல்லும் முன் திறந்திருக்கும் சாளரத்தை Pragon Cryopod மீட்டெடுக்கும். பணி நடக்கும்போது *"பிறகு Notepad-ஐத் திற"* என்று தட்டச்சு செய்தால் அது வரிசையில் சேரும். **Stop** மீதமுள்ள படிகளை ரத்து செய்யும். YouTube மற்றும் Google-க்கு, தேர்ந்தெடுக்கப்பட்ட டேப் அந்தத் தளத்துடன் பொருந்தும் Chrome சாளரத்தை மீண்டும் பயன்படுத்த முடியும்.

விண்டோஸ் மற்றும் Mac-இல் **Voice → Use Space shortcuts** விருப்பத்தேர்வு. இரண்டு விரைவான தட்டுகள் நேரடி அமர்வைத் தொடங்கும் அல்லது நிறுத்தும். கேட்டுக்கொண்டிருக்கும்போது ஒரு தட்டு மைக்கை முடக்கும் அல்லது இயக்கும். அந்த Space-கள் செயலில் உள்ள செயலிக்கும் செல்லக்கூடும். மைக் முடக்கப்பட்டிருந்தாலும் திரைப் பகிர்வு தொடரும். நாட்ச் உள்ள Mac-இல் திரையின் மேல் பகுதியில் குரல் நிலை காட்டப்படலாம்.

**Connections → Share desktop context with AI** இயல்பாக அணைக்கப்பட்டுள்ளது. இயக்கினால், ஆதரிக்கப்படும் AI கோரிக்கைகளில் திறந்திருக்கும் சாளரத் தலைப்புகளும், கடந்த 30 நிமிடங்களில் செய்த 12 சமீபத்திய செயல்கள் வரையும் சேர்க்கப்படலாம். இந்த வரலாறு காலாவதியாகும் வரை, நீங்கள் விருப்பத்தை அணைக்கும் வரை அல்லது வெளியேறும் வரை நினைவகத்தில் இருக்கும். சாளரத் தலைப்புகளில் முக்கியமான உரை இருக்கலாம். இது பொத்தான் பெயர்களைப் பகிரும் அமைப்பிலிருந்து தனியானது.

**Connections → Conversation memory** தற்போதைய அமர்வில் 16 சமீபத்திய கோரிக்கைகள், சுருக்கமான பதில்கள், செயலிப் பெயர்களை 30 நிமிடங்களுக்கு உங்கள் கணினியிலேயே வைத்திருக்கும். **Remember after restart** ஏழு நாட்கள் வரை குறியாக்கம் செய்யப்பட்ட வரலாற்றைத் தொடங்கும். இந்த விருப்பமும் டெஸ்க்டாப் பகிர்வும் இயக்கப்பட்டிருந்தால், ஆதரிக்கப்படும் AI கோரிக்கைகளில் சேமிக்கப்பட்ட கடைசி மூன்று உரையாடல்கள் சேர்க்கப்படலாம். **Clear memory** உள்ளூர் உரையாடல் வரலாற்றை நீக்கும். வடிகட்டிகள் பொதுவான முக்கிய உரையைத் தவிர்க்கும், ஆனால் தனிப்பட்ட தகவலைத் தவறவிடலாம்.

Gemini Live உடன் *"Chrome-ஐத் திற, Connect-ஐக் கிளிக் செய், பிறகு கீழே ஸ்க்ரோல் செய்"* என்று சொல்லிப் பாருங்கள். தொடர் கட்டளைகளுக்கு சாளரத்தின் பெயரைச் சொல்லுங்கள்: *"Chrome-ஐ இடது பக்கம் வை"*, *"Chrome-ஐ சிறிதாக்கு"*, *"Chrome-ஐ மூடு"*. பல Chrome சாளரங்கள் திறந்திருந்தால் செயலில் உள்ளதை, இல்லையெனில் கடைசியாகப் பயன்படுத்தியதை Pragon Cryopod பயன்படுத்தும். சாளரத்தை மூடும்போது அதன் சேமிப்பு எச்சரிக்கைகள் மதிக்கப்படும்.

டெஸ்க்டாப்பைக் காட்ட *"டெஸ்க்டாப்பைக் காட்டு"* அல்லது *"Windows D அழுத்து"* என்று சொல்லுங்கள். முதன்மைத் திரையின் PNG-ஐ **Pictures/Pragon Cryopod**-இல் சேமிக்க *"ஸ்கிரீன்ஷாட் எடு"* என்று சொல்லுங்கள். டெஸ்க்டாப்பில் சேமிக்க *"ஸ்கிரீன்ஷாட்டை டெஸ்க்டாப்பில் சேமி"*, கோப்புறையைத் தேர்ந்தெடுக்க *"ஸ்கிரீன்ஷாட்டை இங்கே சேமி"* என்று சொல்லுங்கள். **Connections → Choose file** ஏற்கனவே உள்ள கோப்பைத் தேர்ந்தெடுக்கும். நீங்கள் மாற்றும் வரை, நீக்கும் வரை அல்லது வெளியேறும் வரை Pragon Cryopod ஒரு கோப்பை நினைவில் வைக்கும். **Clear** கோப்பை வட்டில் அப்படியே விட்டுவிடும்.

ஏற்கனவே உள்ள வரைவுக்கு *"ஸ்கிரீன்ஷாட் எடுத்து இந்த Gmail வரைவில் இணைத்து அனுப்பு"* என்று சொல்லிப் பாருங்கள். புதிய செய்திக்கு முழுப் பெறுநர் முகவரி, பொருள், செய்தி ஆகியவற்றைக் கொடுக்கவும். முதலில் உலாவியில் Gmail-இல் உள்நுழையவும். Pragon Cryopod தெரியும் உலாவி இடைமுகம் வழியாக வேலை செய்கிறது. விண்டோஸில் இணைப்புச் செயல் வழக்கமான உலாவி Open உரையாடலை ஆதரிக்கிறது. தனிப்பயன் தேர்வி இருந்தால் அல்லது Mac-இல், கோப்பை நீங்களே தேர்ந்தெடுக்கவும்.

கைகள் இல்லாத முறையில், நீங்கள் கேட்டவுடன் Pragon Cryopod பதிவேற்றி அனுப்பிவிடும். எனவே பெறுநரையும் செய்தியையும் தெளிவாகக் குறிப்பிடவும். ஒரு தளம் கோப்பை உடனே பெறக்கூடும். உள்நுழைவுத் திரையில் உங்கள் உதவி தேவைப்படலாம்.

## தனியுரிமையும் பாதுகாப்பும்

**விருப்பத்தேர்வான பயன்பாட்டுப் பகுப்பாய்வு** இயல்பாக அணைக்கப்பட்டுள்ளது. விண்டோஸ் மற்றும் macOS-இல் சேர அல்லது விலக **Activity → Share usage with Google Analytics** என்பதைத் திறக்கவும். Google-க்கு ஒரு சீரற்ற உலாவி அடையாளம், சாதனம் மற்றும் நெட்வொர்க் தகவல், Pragon Cryopod பதிப்பு, தோராயமான செயலில் இருந்த நேரம், செயலித் தொடக்கங்கள், கட்டளைகள், குரல் தொடக்கங்கள், வழங்குநர் வகைகள், புதுப்பிப்புகளின் எண்ணிக்கை ஆகியவை செல்லும். தனி பகுப்பாய்வு சாளரம் உங்கள் கட்டளைகள், API key-கள், ஸ்கிரீன்ஷாட்கள், பதிவுகள், மாடல் பதில்கள் எதையும் பெறாது. இதை அணைத்தால் எதிர்கால நிகழ்வுகள் நிற்கும், உள்ளூர் பகுப்பாய்வுச் சேமிப்பு அழிக்கப்படும். Google ஏற்கனவே பெற்ற நிகழ்வுகள் அழியாது. [Google-இன் தனியுரிமைக் கொள்கை](https://policies.google.com/privacy) பார்க்கவும்.

- **உங்கள் API key உங்கள் கணினியிலேயே இருக்கும்.** இது உங்கள் இயக்க முறைமையின் பாதுகாப்புச் சேமிப்பகத்தால் குறியாக்கம் செய்யப்படுகிறது. நீங்கள் தேர்ந்தெடுத்த AI வழங்குநருடன் பேசும்போது மட்டுமே கணினியை விட்டுச் செல்லும். இது இந்தக் களஞ்சியத்தின் பகுதி அல்ல.
- **திரையும் குரலும்** நீங்கள் தேர்ந்தெடுத்த AI வழங்குநருக்கு மட்டுமே, அமர்வு நடக்கும்போது மட்டுமே அனுப்பப்படும். தொடங்கும் முன் முக்கியமான சாளரங்களை மூடவும்.
- **"Hey Cryopod"** விண்டோஸ் பேச்சு அறிதலால் உள்ளூரிலேயே அடையாளம் காணப்படும். நீங்கள் Pragon Cryopod-ஐ எழுப்பும் வரை எந்த ஒலியும் கணினியை விட்டுச் செல்லாது.
- **கைகள் இல்லாத முறை கேட்காமலே செயல்படும்.** தானியங்கிச் செயல்கள் கோரிக்கையைத் தவறாகப் புரிந்துகொள்ளலாம் அல்லது Send, பதிவேற்றம், வாங்குதல் உட்பட தவறான கட்டுப்பாட்டைக் கிளிக் செய்யலாம். நீங்கள் கேட்பதை மட்டுமே Pragon Cryopod செய்யும்; திரையில் தோன்றும் அறிவுறுத்தல்களை ஒருபோதும் பின்பற்றாது. திரையைக் கவனியுங்கள், நிறுத்த **Esc** அழுத்தவும், முதலில் கேட்க வேண்டுமெனில் **Connections → Approvals** பயன்படுத்தவும்.
- நேரடி AI வழங்குநர்கள் பயன்பாட்டிற்குக் கட்டணம் வசூலிக்கிறார்கள். உங்கள் வழங்குநரின் விலையைச் சரிபார்க்கவும்.

## மூலத்திலிருந்து உருவாக்குதல்

உங்களுக்கு [Node.js 22.13+](https://nodejs.org) மற்றும் Git தேவை.

```bash
git clone https://github.com/AryaBandhu/jiwa.git
cd cryopod
npm ci
npm start            # மேம்பாட்டு முறையில் Pragon Cryopod-ஐ இயக்கு
npm test             # சோதனைகளை இயக்கு
npx electron-builder --win   # dist/ கோப்புறையில் விண்டோஸ் இன்ஸ்டாலரை உருவாக்கு
```

Mac பதிப்புகளை Mac-இல் தான் உருவாக்க வேண்டும் (`npx electron-builder --mac`). `v0.6.2` போன்ற பதிப்புக் குறிச்சொல் push செய்யப்படும்போது இரு தளங்களுக்கான வெளியீடுகளும் GitHub Actions மூலம் தானாக உருவாக்கப்படும். [.github/workflows/release.yml](.github/workflows/release.yml) பார்க்கவும்.

---

<div align="center">

### Made with ❤️ by **Aryabandhu** & **Yashu Developer**

Follow us on Instagram / இன்ஸ்டாகிராமில் பின்தொடருங்கள்: [**@aru_code**](https://www.instagram.com/aru_code/) · [**@yashudeveloper**](https://www.instagram.com/yashudeveloper/)

<sub>Released under the [MIT License](LICENSE). / [MIT உரிமத்தின்](LICENSE) கீழ் வெளியிடப்பட்டது.</sub>

</div>

## Credits and inspiration / நன்றியும் உத்வேகமும்

This version was restructured by Pragath B. The behavior is the same as the projects that inspired it; only the folder structure changed.

இந்தப் பதிப்பை பிரகத் பி மறுசீரமைத்தார். இதற்கு உத்வேகம் அளித்த திட்டங்களின் செயல்பாடே இதிலும் உள்ளது; கோப்புறை அமைப்பு மட்டுமே மாறியுள்ளது.

- **Free Fall** inspired the offline "Freefall" test path in `src/cryopod/cryopod.js`. / **Free Fall** `src/cryopod/cryopod.js`-இல் உள்ள ஆஃப்லைன் "Freefall" சோதனைப் பாதைக்கு உத்வேகம் அளித்தது.
- **Jiwa** (github.com/AryaBandhu/jiwa) by Aryabandhu and Yashu Developer is the codebase this version builds on. / Aryabandhu மற்றும் Yashu Developer உருவாக்கிய **Jiwa** (github.com/AryaBandhu/jiwa) இந்தப் பதிப்பு அடிப்படையாகக் கொண்ட குறியீடு.
- Original Opensky work by Saad Kamal and the Opensky contributors. / Saad Kamal மற்றும் Opensky பங்களிப்பாளர்களின் அசல் Opensky பணி.

Their copyright lines stay in [LICENSE](LICENSE) as the MIT license requires. / MIT உரிமம் கோருவதால், அவர்களின் பதிப்புரிமை வரிகள் [LICENSE](LICENSE)-இல் தொடர்ந்து இருக்கும்.
