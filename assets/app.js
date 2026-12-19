const listEl = document.getElementById('list');
const readerEl = document.getElementById('reader');
const searchEl = document.getElementById('search');
let entries = [];
let currentPath = '';
let openSeq = 0;

async function load() {
  try {
    const r = await fetch('content/index.json');
    entries = await r.json();
  } catch (e) {
    readerEl.innerHTML = '<p class="hint">索引加载失败。</p>';
    return;
  }
  renderList('');
  const target = entryFromHash() || entries[0];
  if (target) openEntry(target, { push: false, scroll: false });
}

function entryFromHash() {
  const raw = decodeURIComponent(location.hash.replace(/^#/, ''));
  const [date, slug] = raw.split('/');
  return entries.find(e => e.date === date && e.slug === slug) || null;
}

function renderList(q) {
  listEl.innerHTML = '';
  let lastDate = '';
  for (const e of entries) {
    if (q && !(e.title + e.date + e.slug).toLowerCase().includes(q)) continue;
    if (e.date !== lastDate) {
      const d = document.createElement('div');
      d.className = 'date'; d.textContent = e.date;
      listEl.appendChild(d); lastDate = e.date;
    }
    const b = document.createElement('button');
    b.textContent = e.title;
    b.dataset.path = e.path;
    b.classList.toggle('active', e.path === currentPath);
    b.onclick = () => openEntry(e);
    listEl.appendChild(b);
  }
  if (!listEl.children.length) listEl.innerHTML = '<p class="hint">没有匹配的简报。</p>';
}

// 当前期若不在侧栏可视区内，只滚侧栏本身，不带动页面
function ensureActiveVisible() {
  const b = listEl.querySelector('button.active');
  if (!b) return;
  const lr = listEl.getBoundingClientRect();
  const br = b.getBoundingClientRect();
  if (br.top < lr.top + 36) listEl.scrollTop -= (lr.top + 36 - br.top);
  else if (br.bottom > lr.bottom) listEl.scrollTop += (br.bottom - lr.bottom + 8);
}

async function openEntry(e, opts = {}) {
  const { push = true, scroll = true } = opts;
  const seq = ++openSeq;
  currentPath = e.path;
  for (const b of listEl.querySelectorAll('button'))
    b.classList.toggle('active', b.dataset.path === e.path);
  ensureActiveVisible();
  const hash = '#' + e.date + '/' + e.slug;
  if (location.hash !== hash) {
    if (push) history.pushState(null, '', hash);
    else history.replaceState(null, '', hash);
  }
  // 点侧栏切换时新文章回到顶部：桌面端滚正文容器，移动端滚整页
  if (scroll) {
    readerEl.scrollTop = 0;
    if (readerEl.getBoundingClientRect().top < 0)
      window.scrollTo({ top: readerEl.getBoundingClientRect().top + window.scrollY - 16 });
  }
  readerEl.innerHTML = '<p class="hint">加载中…</p>';
  try {
    const r = await fetch(e.path);
    const md = await r.text();
    if (seq !== openSeq) return;
    if (window.marked) readerEl.innerHTML = marked.parse(md);
    else { const pre = document.createElement('pre'); pre.textContent = md; readerEl.replaceChildren(pre); }
    document.title = e.title + ' · ' + e.date + ' · Muse 每日简报';
  } catch (err) {
    if (seq === openSeq) readerEl.innerHTML = '<p class="hint">正文加载失败。</p>';
  }
}

searchEl.addEventListener('input', () => renderList(searchEl.value.trim().toLowerCase()));
window.addEventListener('hashchange', () => {
  const e = entryFromHash();
  if (e && e.path !== currentPath) openEntry(e, { push: false });
});
load();
