const listEl = document.getElementById('list');
const readerEl = document.getElementById('reader');
const searchEl = document.getElementById('search');
let entries = [];

async function load() {
  try {
    const r = await fetch('content/index.json');
    entries = await r.json();
  } catch (e) {
    readerEl.innerHTML = '<p class="hint">索引加载失败。</p>';
    return;
  }
  renderList('');
  if (entries.length) openEntry(entries[0]);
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
    b.onclick = () => openEntry(e);
    listEl.appendChild(b);
  }
  if (!listEl.children.length) listEl.innerHTML = '<p class="hint">没有匹配的简报。</p>';
}

async function openEntry(e) {
  for (const b of listEl.querySelectorAll('button'))
    b.classList.toggle('active', b.dataset.path === e.path);
  readerEl.innerHTML = '<p class="hint">加载中…</p>';
  try {
    const r = await fetch(e.path);
    const md = await r.text();
    if (window.marked) readerEl.innerHTML = marked.parse(md);
    else { const pre = document.createElement('pre'); pre.textContent = md; readerEl.replaceChildren(pre); }
    document.title = e.title + ' · ' + e.date + ' · Muse 每日简报';
    location.hash = e.date + '/' + e.slug;
  } catch (err) {
    readerEl.innerHTML = '<p class="hint">正文加载失败。</p>';
  }
}

searchEl.addEventListener('input', () => renderList(searchEl.value.trim().toLowerCase()));
load();
