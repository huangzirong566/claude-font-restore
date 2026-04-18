// ==UserScript==
// @name         Claude Font Restore
// @namespace    https://github.com/huangzirong566/claude-font-restore
// @version      1.0.0
// @description  Restores Claude.ai's original typography: Crimson Pro (body) + DM Sans (UI) + Noto Serif SC (CJK)
// @author       huangzirong566
// @match        https://claude.ai/*
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  // ── 状态读取 ──────────────────────────────────────────
  let enabled = GM_getValue('enabled', true);

  // ── Google Fonts 注入 ──────────────────────────────────
  function injectFonts() {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Noto+Serif+SC:wght@300;400;500;600&display=swap';
    (document.head || document.documentElement).appendChild(link);
  }

  // ── CSS 注入 ───────────────────────────────────────────
  GM_addStyle(`
    :root {
      --cfr-body: "Crimson Pro", "Noto Serif SC", "Source Han Serif SC", Georgia, serif;
      --cfr-ui:   "DM Sans", -apple-system, "PingFang SC", sans-serif;
      --cfr-mono: "JetBrains Mono", "Fira Code", ui-monospace, monospace;
    }

    .cfr-active body,
    .cfr-active html {
      font-family: var(--cfr-ui) !important;
    }

    .cfr-active [class*="prose"],
    .cfr-active [class*="markdown"],
    .cfr-active [data-testid*="message"],
    .cfr-active .ProseMirror,
    .cfr-active article,
    .cfr-active p,
    .cfr-active ul,
    .cfr-active ol,
    .cfr-active li,
    .cfr-active blockquote {
      font-family: var(--cfr-body) !important;
      font-size: 16.5px !important;
      line-height: 1.80 !important;
      letter-spacing: 0.008em !important;
      -webkit-font-smoothing: antialiased !important;
    }

    .cfr-active h1,
    .cfr-active h2,
    .cfr-active h3,
    .cfr-active h4,
    .cfr-active h5,
    .cfr-active h6 {
      font-family: var(--cfr-body) !important;
      font-weight: 600 !important;
      letter-spacing: -0.015em !important;
    }

    .cfr-active nav,
    .cfr-active button,
    .cfr-active [class*="sidebar"],
    .cfr-active [class*="nav"],
    .cfr-active [class*="menu"],
    .cfr-active [class*="header"],
    .cfr-active input,
    .cfr-active textarea,
    .cfr-active select,
    .cfr-active label {
      font-family: var(--cfr-ui) !important;
    }

    .cfr-active code,
    .cfr-active pre,
    .cfr-active kbd,
    .cfr-active samp,
    .cfr-active pre *,
    .cfr-active code * {
      font-family: var(--cfr-mono) !important;
      font-size: unset !important;
      line-height: unset !important;
      letter-spacing: unset !important;
    }
  `);

  // ── 激活 / 停用 ────────────────────────────────────────
  function isCode(el) {
    return ['code', 'pre', 'kbd', 'samp'].includes(el.tagName?.toLowerCase())
      || !!el.closest?.('pre, code');
  }

  function clearInlineFont(root) {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.style?.fontFamily && !isCode(root)) root.style.fontFamily = '';
    root.querySelectorAll?.('[style*="font-family"]')
      .forEach(el => { if (!isCode(el)) el.style.fontFamily = ''; });
  }

  let observer = null;

  function activate() {
    document.documentElement.classList.add('cfr-active');
    if (document.body) clearInlineFont(document.body);

    if (observer) return;
    observer = new MutationObserver(mutations => {
      mutations.forEach(m => {
        m.addedNodes.forEach(node => clearInlineFont(node));
        if (m.type === 'attributes' && m.attributeName === 'style') {
          clearInlineFont(m.target);
        }
      });
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style'],
    });
  }

  function deactivate() {
    document.documentElement.classList.remove('cfr-active');
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  // ── 初始化 ─────────────────────────────────────────────
  injectFonts();
  if (enabled) {
    // document-start 时 body 可能还不存在，等 DOM ready
    if (document.body) {
      activate();
    } else {
      document.addEventListener('DOMContentLoaded', activate, { once: true });
    }
  }

  // ── Tampermonkey 菜单开关 ──────────────────────────────
  function updateMenu() {
    GM_registerMenuCommand(
      enabled ? '✅ Claude Font Restore：已启用（点击关闭）' : '❌ Claude Font Restore：已停用（点击开启）',
      () => {
        enabled = !enabled;
        GM_setValue('enabled', enabled);
        enabled ? activate() : deactivate();
        updateMenu();
      }
    );
  }

  updateMenu();
})();
