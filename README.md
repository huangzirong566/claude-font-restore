# Claude Font Restore

A Chrome extension that restores Claude.ai's original typographic identity using high-fidelity free alternatives.

---

## Background

Claude.ai was originally designed with two premium typefaces:

- **Tiempos Text** (Klim Type Foundry) — used for generated content / prose
- **Styrene B** (Commercial Type) — used for UI chrome, buttons, and navigation

These fonts were later removed or replaced. This extension brings back the same typographic feel using freely available alternatives that closely match the original optical character. Sources: [type.today](https://type.today) and [Dear Designer](https://deardesigner.co) have documented these original font choices.

---

## Font Substitutions

| Role | Original | Replacement | Reason |
|---|---|---|---|
| Body / Prose | Tiempos Text | **Crimson Pro** | Closest free match — humanist old-style serif, similar x-height and texture |
| UI / Interface | Styrene B | **DM Sans** | Geometric grotesque with similar weight range and legibility profile |
| CJK Supplement | — | **Noto Serif SC** | Harmonizes with Crimson Pro for Chinese characters |

Commercial fonts cannot be loaded via CDN, so Google Fonts-hosted alternatives are used instead.

---

## Installation

### Developer Mode (Recommended)

1. Clone this repository:
   ```bash
   git clone https://github.com/huangzirong566/claude-font-restore.git
   ```
2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select the `claude-font-restore/` folder
5. Navigate to [claude.ai](https://claude.ai) — fonts apply immediately

### Chrome Web Store

*(Coming soon)*

---

## Usage

Click the extension icon in the Chrome toolbar to open the popup. Use the toggle to enable or disable the font restoration. The setting persists across sessions.

---

## File Structure

```
claude-font-restore/
├── manifest.json       # Extension manifest (MV3)
├── popup.html          # Popup UI
├── popup.js            # Popup logic (toggle, storage, messaging)
├── popup.css           # Popup styles
├── src/
│   ├── content.css     # Font injection via CSS variables + selectors
│   └── content.js      # Activation logic + MutationObserver for streaming
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

---

## Contributing

PRs welcome. If Claude.ai updates their DOM structure and selectors break, please open an issue or submit a fix to `src/content.css`.

---

## License

MIT
