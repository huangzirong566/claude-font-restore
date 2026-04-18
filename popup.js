const toggle = document.getElementById('toggle');
const label  = document.getElementById('toggle-label');

function renderToggle(enabled) {
  toggle.checked = enabled;
  label.textContent = enabled ? 'Enabled' : 'Disabled';
  label.className = 'toggle-label' + (enabled ? '' : ' disabled');
}

// 读取当前状态
chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
  renderToggle(enabled);
});

// 切换
toggle.addEventListener('change', (e) => {
  const enabled = e.target.checked;
  renderToggle(enabled);
  chrome.storage.sync.set({ enabled });

  chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
    if (!tab?.url?.startsWith('https://claude.ai')) return;
    try {
      chrome.tabs.sendMessage(tab.id, { action: enabled ? 'enable' : 'disable' });
    } catch (err) {
      // content script not yet injected, storage state will apply on next load
    }
  });
});

// 阻止 GitHub 链接在扩展弹窗内导航
document.getElementById('github-link').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.tabs.create({ url: e.currentTarget.href });
});
