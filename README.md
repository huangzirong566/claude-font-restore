<div align="center">

# Claude Font Restore

**Claude.ai just changed its fonts. This puts them back.**

[![Install on Greasy Fork](https://img.shields.io/badge/Install-Greasy%20Fork-brightgreen?style=for-the-badge&logo=tampermonkey)](https://greasyfork.org/zh-CN/scripts/574385-claude-font-restore)
[![GitHub stars](https://img.shields.io/github/stars/huangzirong566/claude-font-restore?style=for-the-badge)](https://github.com/huangzirong566/claude-font-restore/stargazers)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)

</div>

---

## The problem

In early 2025, Claude.ai shipped a major UI update that replaced its original fonts — **Tiempos Text** (body) and **Styrene B** (UI) — with generic system fonts. If you've been using Claude for a while, you probably noticed: the reading experience got noticeably worse. Text feels cramped. Long conversations are harder to read. The interface lost its personality.

You're not imagining it.

---

## The fix

This userscript restores the original typographic feel using free alternatives that closely match the originals:

| Where | Original | Restored with |
|---|---|---|
| Responses & prose | Tiempos Text | **Crimson Pro** |
| Buttons, menus, UI | Styrene B | **DM Sans** |
| Chinese text | — | **Noto Serif SC** |

Code blocks and syntax highlighting are completely untouched.

---

## Install (2 clicks)

**1. Get Tampermonkey**
A free, trusted browser extension used by 10M+ people.
→ [Install Tampermonkey](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) *(Chrome · Edge · Firefox · Safari)*

**2. Install this script**
→ [Install Claude Font Restore on Greasy Fork](https://greasyfork.org/zh-CN/scripts/574385-claude-font-restore)

Click the green **Install this script** button. Refresh Claude. Done.

---

## Toggle on/off

Click the **Tampermonkey icon** in your toolbar → tap the menu item to enable or disable. Your preference is saved automatically.

---

## FAQ

**Does this affect Claude's functionality?**
No. It only changes how text looks. All features, code blocks, and UI interactions work exactly as before.

**Will this break when Claude updates?**
Possibly — Claude sometimes changes their DOM structure. If something breaks, open an issue and I'll push a fix.

**Does it work in Firefox / Edge / Safari?**
Yes, as long as Tampermonkey (or Violentmonkey) is installed.

**Is this related to Anthropic?**
No. This is an independent open-source project.

---

## Contributing

PRs welcome — especially if Claude's selectors change and fonts stop applying. The relevant file is `src/content.css`.

---

<div align="center">

If this improved your reading experience, a ⭐ goes a long way.

</div>
