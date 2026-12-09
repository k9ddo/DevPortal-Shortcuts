<div align="center">

# D.D.P.S — Discord Dev Portal Shortcuts

**Quality-of-life hotkeys & automation for the Discord Developer Portal.**

[![Version](https://img.shields.io/badge/version-v1.0-5865F2?style=for-the-badge&logo=discord&logoColor=white)](#)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Userscript](https://img.shields.io/badge/type-userscript-orange?style=for-the-badge&logo=tampermonkey&logoColor=white)](#installation)
[![Platform](https://img.shields.io/badge/platform-discord.com%2Fdevelopers-2C2F33?style=for-the-badge&logo=discord&logoColor=white)](#)

[![Author](https://img.shields.io/badge/author-k9ddo-black?style=flat-square&logo=github)](#)
[![Maintenance](https://img.shields.io/badge/maintained-yes-brightgreen?style=flat-square)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#contributing)

</div>

---

## About

**D.D.P.S** is a browser userscript (ScriptVault / Tampermonkey / Violentmonkey / Greasemonkey) that streamlines everyday tasks on the **Discord Developer Portal**. It silently enables the hidden widget-config experiment, adds keyboard shortcuts for navigation, and provides small automation/copy-assist helpers for OAuth2 setup   all wrapped in a clean, Discord-styled UI (slide-down toasts, glassy modals, and a sticky-note copy helper).

> This project interacts with Discord's internal webpack modules and DOM. It is an unofficial, community-made tool and is **not affiliated with or endorsed by Discord**.

---

## Features

| Hotkey | Action |
|:------:|--------|
| <kbd>Alt</kbd> + <kbd>W</kbd> | Jump to the app's **Widget** tab (or show a tutorial modal if no app is selected) |
| <kbd>Alt</kbd> + <kbd>Z</kbd> | Jump back to the **Applications** hub |
| <kbd>Alt</kbd> + <kbd>C</kbd> | Instantly **copy the current app's Client/Bot ID** |
| <kbd>Alt</kbd> + <kbd>T</kbd> | Jump straight to the **Bot Token** section |
| <kbd>Alt</kbd> + <kbd>Q</kbd> | Open an **OAuth2 copy-assist sticky note** with a ready-made redirect URI & auth URL |

Additional automation:

- **Auto-enables** the hidden widget-config editor experiment on load.
- **OAuth2 auto-fill**   automatically fills an empty redirect URI field, enables the `sdk.social_layer_presence` scope checkbox, and selects the redirect URI in the dropdown.
- A custom **slide-down toast notification system** for success/warning feedback.
- A **welcome banner** on load listing all available hotkeys (auto-dismisses after a few seconds).
- A **video tutorial modal** for finding the widget menu when no app is open.
- A **sticky-note-style modal** for quickly copying the redirect URI / auth URL, with redundant reload/session protection so it reopens correctly if you navigate mid-flow.

<details>
<summary><strong>Click to see a full breakdown of internals</strong></summary>

<br>

- Polls `window.webpackChunkdiscord_developers` until Discord's client bundle is available, then patches in a temporary webpack module to read the module cache and locate the `ApexExperimentStore` to force-enable the `2026-03-widget-config-editor` experiment override.
- Uses native `HTMLInputElement` value setters + dispatched `input` events to safely set values on React-controlled form inputs.
- Uses `sessionStorage` to remember a "pending sticky note" request across a page navigation (e.g. when Alt+Q is pressed outside the OAuth2 tab).

</details>

---

## Installation

1. Install a userscript manager:

Chromium: (Chrome, Edge, Brave, Opera, Vivaldi, etc)
   - [ScriptVault](https://chromewebstore.google.com/detail/scriptvault/jlhdbkeijcbgnonpfkfkkkhfmbeejkgh?hl=en) ![Recommended](https://img.shields.io/badge/Recommended-%E2%9C%94-brightgreen)
   - [Tampermonkey](https://www.tampermonkey.net/) 
   
Firefox:
   - [Violentmonkey](https://violentmonkey.github.io/) ![Recommended](https://img.shields.io/badge/Recommended-%E2%9C%94-brightgreen)
   - [Tampermonkey](https://www.tampermonkey.net/) 
   - [Greasemonkey](https://www.greasespot.net/) 
2. Click the raw script file and copy its code directly and paste it into your Script manager:
   ```
   DevPortal_Shortcuts_user.js
   ```
   Or download it directly from Greasyfork: https://greasyfork.org/en/scripts/587275-d-d-p-s-discord-dev-portal-shortcuts 

greasyfork KEEPS THINKING ITS A USERCSS so no greasyfork download links

</details>

  
3. Your userscript manager should prompt you to **install** it automatically.
4. Navigate to `https://discord.com/developers/applications` and the toolkit will load automatically.

---

## Usage

Just open any page under `discord.com/developers/applications` and start using the hotkeys above. A welcome banner will appear in the top-right corner on every load, reminding you of the available shortcuts.

<div align="center">

<sub>Redirect URI used by the copy-assist / OAuth2 automation: <code>https://discord.com/</code>   edit the <code>REDIRECT_URI</code> constant at the top of the script to change it.</sub>

</div>

---

## Script Metadata

```text
@name         D.D.P.S — Discord Dev Portal Shortcuts
@namespace    discord:99_Shadow_90
@version      v1.0
@author       k9ddo
@match        https://discord.com/developers/applications*
@grant        none
@run-at       document-idle
@license      MIT
```

---

## Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-thing`)
3. Commit your changes (`git commit -m 'Add amazing thing'`)
4. Push to the branch (`git push origin feature/amazing-thing`)
5. Open a Pull Request

---
## 📄 License & Attribution

This project is open-source software licensed under the **MIT License**.

```text
MIT License

Copyright (c) 2026 bimbisaar (k9ddo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
---

<div align="center">

Made for Discord developers who hate clicking through menus.

</div>
