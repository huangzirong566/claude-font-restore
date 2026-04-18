const HTML = document.documentElement;
const CLASS = 'cfr-active';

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
  HTML.classList.add(CLASS);
  clearInlineFont(document.body);

  if (observer) return;
  observer = new MutationObserver(mutations => {
    mutations.forEach(m => {
      m.addedNodes.forEach(node => clearInlineFont(node));
      if (m.type === 'attributes' && m.attributeName === 'style') {
        clearInlineFont(m.target);
      }
    });
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style'],
  });
}

function deactivate() {
  HTML.classList.remove(CLASS);
  if (observer) {
    observer.disconnect();
    observer = null;
  }
}

// 初始化：读取存储状态
chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
  if (enabled) activate();
});

// 监听来自 popup 的消息
chrome.runtime.onMessage.addListener(({ action }) => {
  if (action === 'enable')  activate();
  if (action === 'disable') deactivate();
});
