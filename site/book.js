/* 교재 읽기 화면
   저장소의 md 원고를 그대로 읽어 보여 준다. 원고(pages/*.md)나 목차(TOC.md)를 고쳐 올리면 사이트도 함께 바뀐다. */
(async function () {
  const { REPO, root } = PT;
  const main = document.getElementById('doc'), side = document.getElementById('side');
  const ask = new URLSearchParams(location.search).get('p') || 'pages/00-intro.md';
  // 저장소 안의 md 파일만 연다
  const path = /^[\w-]+(\/[\w-]+)*\.md$/.test(ask) ? ask : 'pages/00-intro.md';
  const get = async (p) => { const r = await fetch(root + p); if (!r.ok) throw new Error(p + ' ' + r.status); return r.text(); };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // 깃허브 주소를 사이트 안 주소로 바꾼다
  function local(url) {
    const [u, hash = ''] = url.split('#'), h = hash ? '#' + hash : '';
    if (u.includes('htmlpreview.github.io')) return { href: root + 'web/hangman_guide.html' };
    let m = u.match(/^https:\/\/github\.com\/nabilera1\/python_textbook_1\/(blob|raw)\/main\/(.+)$/) || u.match(/^https:\/\/raw\.githubusercontent\.com\/nabilera1\/python_textbook_1\/(main)\/(.+)$/);
    if (!m) return null;
    if (m[1] === 'blob') return m[2].endsWith('.md') ? { href: PT.book(m[2]) + h } : null;
    return { href: root + m[2], file: m[2] };
  }

  // 표준 md 규칙에서는 **자료(상태)**이 처럼 괄호 뒤에 조사가 붙으면 굵게 되지 않으므로 직접 처리한다
  marked.use({ extensions: [{
    name: 'kstrong', level: 'inline', start: (s) => s.indexOf('**'),
    tokenizer(s) { const m = /^\*\*(?=[^\s*])((?:`[^`\n]*`|[^`\n])*?[^\s])\*\*/.exec(s); if (m) return { type: 'kstrong', raw: m[0], tokens: this.lexer.inlineTokens(m[1]) }; },
    renderer(t) { return `<strong>${this.parser.parseInline(t.tokens)}</strong>`; },
  }] });

  let toc = [];
  try {
    const t = await get('TOC.md');
    toc = [...t.matchAll(/^( *)- \[(.+?)\]\((.+?)\)/gm)].map((m) => ({ lv: m[1].length / 2, title: m[2], path: m[3] }));
    let html = '', lv = -1;
    toc.forEach((x) => {
      if (x.lv > lv) html += '<ul>'; else html += '</li>' + '</ul></li>'.repeat(lv - x.lv);
      lv = x.lv;
      html += `<li><a href="${PT.book(x.path)}"${x.path === path ? ' aria-current="page"' : ''}>${esc(x.title)}</a>`;
    });
    side.innerHTML = html + '</li></ul>'.repeat(lv + 1);
    const cur = side.querySelector('[aria-current]');
    if (cur) side.scrollTop = cur.offsetTop - side.clientHeight / 2;
  } catch (e) { side.innerHTML = `<a href="${REPO}/blob/main/TOC.md">깃허브에서 목차 보기</a>`; }

  const i = toc.findIndex((x) => x.path === path);
  PT.mark({ 'pages/00-4-notebooks.md': 'notebooks', 'pages/00-3-download.md': 'download' }[path] || (path.startsWith('pages/05') ? 'training' : 'book'));
  let md;
  try { md = await get(path); } catch (e) {
    main.innerHTML = `<h1>페이지를 열지 못했습니다</h1><p>주소가 바뀌었거나 인터넷 연결이 끊겼을 수 있습니다. 왼쪽 목차에서 다시 고르거나 <a href="${REPO}/blob/main/${path}">깃허브에서 이 원고</a>를 열어 보세요.</p>`;
    return;
  }
  // 위키독스 규칙에 따라 원고에는 # 제목이 없으므로 목차의 제목을 쓴다
  main.innerHTML = (i >= 0 ? `<h1>${esc(toc[i].title)}</h1>` : '') + marked.parse(md);
  document.title = (main.querySelector('h1')?.textContent || path) + ' | 파이썬 텍스트 게임 코딩 실습';

  const ids = {};
  main.querySelectorAll('h2,h3').forEach((h) => { const s = h.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-'); h.id = ids[s] ? `${s}-${ids[s]}` : s; ids[s] = (ids[s] || 0) + 1; });
  main.querySelectorAll('table').forEach((t) => { const w = document.createElement('div'); w.className = 'table-wrap'; t.replaceWith(w); w.append(t); });
  main.querySelectorAll('img').forEach((m) => { const l = local(m.getAttribute('src')); if (l) m.src = l.href; m.loading = 'lazy'; });
  main.querySelectorAll('a[href]').forEach((a) => {
    const l = local(a.getAttribute('href'));
    if (l) { a.href = l.href; if (l.file) a.setAttribute('download', l.file.split('/').pop()); } else if (/^https?:/.test(a.getAttribute('href'))) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  main.querySelectorAll('pre').forEach((p) => {
    const c = p.querySelector('code');
    if (c && /language-(python|py)\b/.test(c.className)) {
      hljs.highlightElement(c);
      const w = document.createElement('div'); w.className = 'code-box'; p.replaceWith(w); w.append(p);
      const b = document.createElement('button'); b.type = 'button'; b.textContent = '복사'; w.append(b);
      b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(c.textContent); b.textContent = '복사됨'; } catch (_) { b.textContent = '복사 실패'; } setTimeout(() => (b.textContent = '복사'), 1500); });
    }
  });
  if (i >= 0) {
    const nav = document.createElement('nav'); nav.className = 'pager'; nav.setAttribute('aria-label', '앞뒤 페이지');
    if (toc[i - 1]) nav.innerHTML += `<a href="${PT.book(toc[i - 1].path)}"><small>이전</small>${esc(toc[i - 1].title)}</a>`;
    if (toc[i + 1]) nav.innerHTML += `<a class="next" href="${PT.book(toc[i + 1].path)}"><small>다음</small>${esc(toc[i + 1].title)}</a>`;
    main.append(nav);
  }
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
})();
document.querySelector('.toc-btn').addEventListener('click', (e) => e.target.setAttribute('aria-expanded', document.getElementById('side').classList.toggle('open')));
