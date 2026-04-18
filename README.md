<div align="center">

# ✦ Claude Font Restore

**Bring back the beautiful typography Claude.ai used to have.**

[![Greasy Fork](https://img.shields.io/badge/Install-Greasy%20Fork-brightgreen?style=for-the-badge&logo=tampermonkey)](https://greasyfork.org/zh-CN/scripts/574385-claude-font-restore)
[![GitHub stars](https://img.shields.io/github/stars/huangzirong566/claude-font-restore?style=for-the-badge)](https://github.com/huangzirong566/claude-font-restore/stargazers)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-orange?style=for-the-badge)]()

*Crimson Pro · DM Sans · Noto Serif SC*

</div>

---

## What does it do?

Claude.ai originally shipped with two premium typefaces — **Tiempos Text** (body) and **Styrene B** (UI). These were later removed. This script restores the same typographic feel using freely available alternatives:

| Role | Original font | Replacement |
|---|---|---|
| Body / Prose | Tiempos Text | **Crimson Pro** |
| UI / Interface | Styrene B | **DM Sans** |
| Chinese characters | — | **Noto Serif SC** |

---

## Install in 2 steps

**Step 1 — Install Tampermonkey**

> Tampermonkey is a free browser extension that lets you run custom scripts. Millions of people use it.

👉 [Install Tampermonkey from Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)

**Step 2 — Install this script**

👉 [Install Claude Font Restore from Greasy Fork](https://greasyfork.org/zh-CN/scripts/574385-claude-font-restore)

Click the green **安装此脚本 / Install this script** button. Done.

---

## How to toggle on/off

Click the **Tampermonkey icon** in your browser toolbar → you'll see:

```
Claude Font Restore: ON (click to disable)
```

Click it to toggle. Your preference is saved automatically.

---

## Why does this exist?

Claude.ai's original font pairing was widely appreciated by designers and heavy users. The switch to system fonts made the reading experience noticeably worse — especially for long conversations. This script is a minimal, non-invasive fix.

> Code blocks, syntax highlighting, and all UI functionality are completely unaffected.

---

## Background

The original font choices were documented by the type community:
- [type.today](https://type.today) — Tiempos Text specimen
- [Dear Designer](https://deardesigner.co) — Styrene B reference

Commercial fonts can't be loaded via CDN, so this script uses the closest Google Fonts alternatives.

---

## Contributing

If Claude.ai updates their DOM structure and the selectors break, please open an issue or submit a PR to `src/content.css`. Contributions welcome.

---

## License

MIT — use freely, modify freely.

---

<div align="center">

If this made your Claude experience better, consider leaving a ⭐ on GitHub.

</div>
