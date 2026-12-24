/* 공통 머리글·바닥글. 각 페이지 <body data-root="../" data-page="book"> 로 위치와 메뉴를 알려 준다. */
(function () {
  const REPO = 'https://github.com/nabilera1/python_textbook_1';   // 저장소 주소가 바뀌면 여기만 고친다
  const root = document.body.dataset.root || '', page = document.body.dataset.page || '';
  window.PT = { REPO, root, book: (p) => `${root}site/book.html?p=${p}` };
  const menu = [
    ['home', '홈', root + 'index.html'], ['book', '교재', PT.book('pages/00-intro.md')],
    ['training', '교사 연수', PT.book('pages/05-training.md')], ['notebooks', '실습 노트북', PT.book('pages/00-4-notebooks.md')],
    ['download', '자료실', PT.book('pages/00-3-download.md')], ['hangman', '행맨 설명', root + 'web/hangman_guide.html'],
  ];
  const header = document.createElement('header');
  header.className = 'top';
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="${root}index.html"><svg viewBox="0 0 34 20" aria-hidden="true"><rect x="1" y="1" width="28" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M31 7h1.5v6H31z" fill="currentColor"/><path d="M5 5h5v10H5zM12.500 5h5v10h-5z" fill="#F2682E"/><path d="M20 5h5v10h-5z" fill="#FFC93C"/></svg>파이썬 텍스트 게임 코딩 실습</a>
    <button class="menu-btn" type="button" aria-expanded="false">메뉴</button>
    <nav class="nav" aria-label="주 메뉴">${menu.map(([k, t, h]) => `<a data-k="${k}" href="${h}">${t}</a>`).join('')}</nav>
    <button class="theme-btn" type="button" aria-label="밝은 화면과 어두운 화면 바꾸기" title="밝은 화면/어두운 화면"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.200"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/></svg></button>
  </div>`;
  document.body.prepend(header);
  PT.mark = (k) => header.querySelectorAll('.nav a').forEach((a) => { const on = a.dataset.k === k; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  PT.mark(page);
  const btn = header.querySelector('.menu-btn'), nav = header.querySelector('.nav');
  btn.addEventListener('click', () => btn.setAttribute('aria-expanded', nav.classList.toggle('open')));
  header.querySelector('.theme-btn').addEventListener('click', () => {
    const el = document.documentElement;
    el.dataset.theme = el.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('pt-theme', el.dataset.theme); } catch (_) { /* 저장이 막힌 브라우저 */ }
  });
  const footer = document.createElement('footer');
  footer.className = 'foot';
  footer.innerHTML = `<div class="wrap"><div>김동균(nabilera1@naver.com)<br><a href="https://teacher.wikidocs.net/">teacher.wikidocs.net</a></div>
    <div class="foot-links"><a href="${REPO}">깃허브 저장소</a><a href="${REPO}/archive/refs/heads/main.zip">전체 자료 내려받기(zip)</a></div></div>`;
  document.body.append(footer);
})();
