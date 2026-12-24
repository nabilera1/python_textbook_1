/* 첫 화면의 '영단어 구조대' 미니 게임. 단어장과 규칙은 source/word_rescue.py 와 같다. */
(function () {
  const WORDS = { help: '도움', safe: '안전한', hope: '희망', rescue: '구조하다', friend: '친구', share: '나누다', smile: '미소', together: '함께' };
  const MAX_BATTERY = 6;
  const box = document.getElementById('game');
  box.innerHTML = `
    <svg class="scene" viewBox="0 -44 560 254" role="img" aria-label="산꼭대기에서 구조 신호를 보내는 친구와 구조 헬기">
      <path d="M0 210V150L90 92 170 146 250 104 330 160 430 100 560 170V210Z" fill="var(--m1)" opacity=".75"/>
      <path d="M170 210L318 128 352 96 388 96 424 134 560 210Z" fill="var(--m2)"/>
      <path d="M352 96L388 96 424 134 398 128 380 142 362 122 338 134 318 128Z" fill="#fff"/>
      <path d="M0 210V186L120 158 250 196 370 176 560 204V210Z" fill="var(--m3)"/>
      <g class="sig" fill="none" stroke="var(--sos)" stroke-width="4" stroke-linecap="round">${[22, 36, 50].map((r) => `<path d="M${370 + r * 0.7} ${58 - r * 0.7}A${r} ${r} 0 0 1 ${370 + r * 0.7} ${58 + r * 0.7}M${370 - r * 0.7} ${58 - r * 0.7}A${r} ${r} 0 0 0 ${370 - r * 0.7} ${58 + r * 0.7}"/>`).join('')}</g>
      <g class="pal"><path d="M364 96V82M376 96V82" stroke="#171B3D" stroke-width="5" stroke-linecap="round"/><path d="M370 84V66" stroke="#D9480F" stroke-width="13" stroke-linecap="round"/><path d="M365 66L354 52M375 66L386 52" stroke="#D9480F" stroke-width="5" stroke-linecap="round"/><circle cx="370" cy="51" r="7.500" fill="#F6C9A2"/><path d="M362 50a8 8 0 0 1 16 0Z" fill="#171B3D"/></g>
      <g class="heli"><path class="rope" stroke="var(--ink)" stroke-width="2.500" d="M0 0V0"/><path d="M-34 -30H34" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><path d="M0 -30V-18" stroke="var(--ink)" stroke-width="4"/><path d="M-12 -14L-58 -20V-12L-14 2Z" fill="#D9480F"/><path d="M-62 -32V-8" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/><path d="M-20 -8Q-20 -20 -6 -20H8Q28 -20 32 -2Q33 8 22 8H-6Q-20 8 -20 -8Z" fill="#D9480F"/><path d="M10 -14Q23 -13 26 -2H10Z" fill="#fff"/><path d="M-14 15H24M-6 8V15M16 8V15" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></g>
    </svg>
    <div class="g-body">
      <div class="g-row"><div class="g-word" role="img"></div><div class="g-bat" role="img"></div></div>
      <output class="g-msg" aria-live="polite"></output>
      <div class="g-keys" role="group" aria-label="알파벳 고르기">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r) => `<div>${[...r].map((c) => `<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`).join('')}</div>
      <div class="g-act"><button class="btn small ghost g-tip" type="button">뜻 힌트 보기</button><button class="btn small ghost g-new" type="button">새 암호</button></div>
    </div>`;
  const $ = (s) => box.querySelector(s);
  let word, guessed, battery, over, hint, pos = { x: 84, y: 40, r: 0, u: 0 }, raf;

  function draw({ x, y, r, u }) {            // x, y: 헬기 위치, r: 줄 길이, u: 친구가 끌려 올라간 높이
    $('.heli').setAttribute('transform', `translate(${x} ${y})`);
    $('.rope').setAttribute('d', `M0 12V${12 + r}`);
    $('.pal').setAttribute('transform', `translate(0 ${-u})`);
  }
  function fly(to, ms) {
    cancelAnimationFrame(raf);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { pos = to; return draw(pos); }
    const from = { ...pos }, t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      pos = {}; for (const n in to) pos[n] = from[n] + (to[n] - from[n]) * e;
      draw(pos); if (k < 1) raf = requestAnimationFrame(step);
    })(t0);
  }
  function show(msg) {
    const w = $('.g-word');
    w.classList.toggle('long', word.length > 6);
    w.innerHTML = [...word].map((c) => guessed.includes(c) ? `<span>${c}</span>` : over ? `<span class="miss">${c}</span>` : '<span></span>').join('');
    w.setAttribute('aria-label', '암호판: ' + [...word].map((c) => (guessed.includes(c) || over ? c : '빈칸')).join(' '));
    const b = $('.g-bat');
    b.classList.toggle('low', battery <= 2);
    b.setAttribute('aria-label', `배터리 ${battery}칸`);
    b.innerHTML = Array.from({ length: MAX_BATTERY }, (_, i) => `<i class="${i < battery ? '' : 'off'}"></i>`).join('');
    $('.sig').style.opacity = over ? 0 : 0.15 + 0.85 * battery / MAX_BATTERY;
    $('.g-msg').textContent = msg + (hint && !over ? ` (뜻: ${WORDS[word]})` : '');
    box.querySelectorAll('[data-c]').forEach((k) => {
      const c = k.dataset.c, said = guessed.includes(c);
      k.className = said ? (word.includes(c) ? 'hit' : 'no') : '';
      k.disabled = over || said;
    });
    $('.g-tip').disabled = hint || over;
    $('.g-new').classList.toggle('ghost', !over);
    $('.g-new').textContent = over ? '다시 출동하기' : '새 암호';
  }
  const START = '알파벳을 골라 암호를 완성하면 헬기가 출동합니다.';
  function start() {
    const list = Object.keys(WORDS).filter((w) => w !== word);
    word = list[Math.floor(Math.random() * list.length)];
    guessed = []; battery = MAX_BATTERY; over = hint = false;
    fly({ x: 84, y: 40, r: 0, u: 0 }, 700);
    show(START);
  }
  function guess(c) {
    if (over || guessed.includes(c)) return;
    guessed.push(c);
    const hit = word.includes(c);
    if (!hit) battery--;
    const won = [...word].every((x) => guessed.includes(x));
    over = won || battery === 0;
    if (won) {                                // 친구 위로 날아가 → 줄을 내리고 → 끌어 올린다
      const now = word, next = (to, ms, wait) => setTimeout(() => { if (over && word === now) fly(to, ms); }, wait);
      fly({ x: 370, y: 0, r: 0, u: 0 }, 1000);
      next({ x: 370, y: 0, r: 42, u: 0 }, 450, 1020);
      next({ x: 370, y: -6, r: 24, u: 24 }, 700, 1500);
    }
    show(won ? `구조 성공! 암호 ${word} = ${WORDS[word]}` : over ? `신호가 끊겼어요. 암호는 ${word}(${WORDS[word]})였어요.` : hit ? '암호에 있는 글자예요.' : '암호에 없는 글자예요. 신호가 약해집니다.');
    if (over) $('.g-new').focus({ preventScroll: true });
  }
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) guess(b.dataset.c); });
  box.tabIndex = -1;                          // 게임 안을 누른 뒤에는 실제 키보드로도 칠 수 있다
  box.addEventListener('keydown', (e) => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) guess(e.key.toLowerCase()); });
  $('.g-tip').addEventListener('click', () => { hint = true; show($('.g-msg').textContent); });
  $('.g-new').addEventListener('click', start);
  start();
})();
