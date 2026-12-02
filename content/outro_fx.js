/* 마지막 인사 장(리송 쌤 · 두근이 → 2027 두근두근 프로젝트): 두근두근 스튜디오 끝 화면 음악 A '항해 마림바'(다 장조 108, 직접 합성 · 외부 음원 없음)를
   배경으로 깔고, 두 캐릭터가 박자(108 BPM)에 맞춰 통통 튄다.
   - 음악: assets/audio/outro_marimba.m4a(43.6초, 스튜디오 kit/pipeline/outro_synth.py의 악기 · 악보로 6마디 × 3번 + 마침 화음).
     장에 들어오면 서서히 커지고, 장을 떠나면 서서히 줄어 멈춘다. 처음부터 이 장으로 바로 열어 소리가 막히면 첫 키 · 클릭에 다시 튼다.
   - 움직임: 인사 무대에서는 지금 대사하는 캐릭터만 두 박(약 1.11초)마다 '통(키의 11%) · 통(5%)' 하고 눌렸다 늘어나며 튄다.
     다음 캐릭터가 말하기 시작하면 앞 캐릭터는 하던 통통을 마저 끝내고 선다. 2027 무대에서는 리송 PD · 두근이가 등장하자마자
     통 · 통 · 통 세 번(점점 낮게)만 튀고 선다. 튀는 높이는 키에 비례해 휴대폰처럼 덱이 작게 줄어든 화면에서도 보인다.
     말풍선 · '감사합니다'는 튕기듯 나타나고, 무대에는 음표가 떠오른다. 기기에서 '동작 줄이기'를 켜면 꾸밈 움직임은 멈추지만,
     발표자가 원한 두 캐릭터의 통통은 그대로 둔다. */
(function () {
  var stage = document.getElementById('stage'); if (!stage) return;
  var sec = [].filter.call(stage.querySelectorAll('section.slide'), function (s) { return s.querySelector('.bye'); })[0];
  if (!sec) return;
  sec.classList.add('bye-fx');

  var beat = 60 / 108;
  var UP = 'animation-timing-function:cubic-bezier(.2,.7,.35,1)', DOWN = 'animation-timing-function:cubic-bezier(.55,0,.8,.35)';
  function tong(name, big, small) {   // 큰 통 · 작은 통(키의 %), 눌렸다(scale 가로↑세로↓) 늘어나며(가로↓세로↑) 튄다
    var f = function (y, r, sx, sy, tf) { return 'transform:translateY(' + (-y) + '%) rotate(' + r + 'deg) scale(' + sx + ',' + sy + ')' + (tf ? ';' + tf : ''); };
    return '@keyframes ' + name + '{' +
      '0%{' + f(0, 0, 1, 1) + '}' +
      '7%{' + f(0, 0, 1.05, .95) + '}' +                 // 웅크리고
      '13%{' + f(big * .3, -.5, .97, 1.04, UP) + '}' +     // 쭉 늘어나며 뛰어올라
      '27%{' + f(big, -1.5, 1, 1, DOWN) + '}' +     // 꼭대기
      '41%{' + f(0, 0, 1.06, .94) + '}' +                 // 통! 내려앉아 눌림
      '49%{' + f(small * .3, .5, .98, 1.03, UP) + '}' +
      '61%{' + f(small, 1.5, 1, 1, DOWN) + '}' +
      '73%{' + f(0, 0, 1.04, .96) + '}' +                 // 통!
      '83%{' + f(0, 0, .99, 1.01) + '}' +
      '100%{' + f(0, 0, 1, 1) + '}}';
  }
  function hops(name, hs) {            // 등장 직후 몇 번만: hs = 차례로 튀는 높이(키의 %), 한 번에 한 박
    var f = function (y, r, sx, sy, tf) { return 'transform:translateY(' + (-y) + '%) rotate(' + r + 'deg) scale(' + sx + ',' + sy + ')' + (tf ? ';' + tf : ''); };
    var seg = 100 / hs.length, pc = function (x) { return x.toFixed(1) + '%'; }, out = '@keyframes ' + name + '{0%{' + f(0, 0, 1, 1) + '}';
    hs.forEach(function (h, i) {
      var o = i * seg, r = i % 2 ? 1.5 : -1.5;
      out += pc(o + seg * .12) + '{' + f(0, 0, 1.05, .95) + '}' +
             pc(o + seg * .28) + '{' + f(h * .3, r / 3, .97, 1.04, UP) + '}' +
             pc(o + seg * .55) + '{' + f(h, r, 1, 1, DOWN) + '}' +
             pc(o + seg * .85) + '{' + f(0, 0, 1.06, .94) + '}';
    });
    return out + '100%{' + f(0, 0, 1, 1) + '}}';
  }
  var css = document.createElement('style');
  css.textContent = [
    '.bye-fx .bye-stage{position:relative;overflow:hidden}',
    '.bye-fx .bye-c img{transform-origin:50% 100%}',
    '.bye-fx .bye-say{margin-bottom:54px}',   // 크게 튀어 올라도 말풍선 꼬리에 닿지 않게(꼬리 끝과 쉴 때 48px)
    '.slide.cur.bye-fx .bye-c.hop:not(.off) img{animation:byeTong ' + (2 * beat).toFixed(3) + 's ease-in-out infinite}',   // 대사하는 동안만(.hop은 아래 스크립트가 붙이고 뗌)
    tong('byeTong', 11, 5),     // 인사 무대(그림 300px): 약 33px · 15px
    hops('byeHop3', [14, 10, 6]),   // 2027 무대(그림 140~150px): 약 21 · 15 · 9px, 세 번만
    '.slide.cur.bye-fx .bye-c:not(.off) .bye-say{animation:byePop .65s cubic-bezier(.34,1.56,.64,1) both,byeBob ' + (4 * beat).toFixed(3) + 's ease-in-out .65s infinite}',
    // 셋째 단계: 무대가 동그랗게 열리고, 2027 · 제목 · 감사합니다가 튕기듯, 친구들이 차례로 뛰어오르고 리송 PD · 두근이는 등장하자마자 통 · 통 · 통
    '.slide.cur.bye-fx .bye-proj:not(.off){animation:byeIris .9s cubic-bezier(.2,.8,.2,1) both}',
    '@keyframes byeIris{0%{clip-path:circle(0% at 50% 60%)}100%{clip-path:circle(140% at 50% 60%)}}',
    '.slide.cur.bye-fx .bye-proj:not(.off) .yr{animation:byePop .6s cubic-bezier(.34,1.56,.64,1) .35s both}',
    '.slide.cur.bye-fx .bye-proj:not(.off) h2{animation:byePop .75s cubic-bezier(.34,1.56,.64,1) .5s both,byeBob ' + (2 * beat).toFixed(3) + 's ease-in-out 1.3s infinite}',
    '.slide.cur.bye-fx .bye-proj:not(.off) p{animation:byePop .6s cubic-bezier(.34,1.56,.64,1) 3.6s both}',
    '.slide.cur.bye-fx .bye-proj:not(.off) .bye-card{animation:byeCard .8s cubic-bezier(.34,1.56,.64,1) .85s both,byeBob ' + (6 * beat).toFixed(3) + 's ease-in-out 1.7s infinite}',
    '@keyframes byeCard{0%{transform:scale(.55) rotate(-5deg);opacity:0}100%{transform:none;opacity:1}}',
    '.slide.cur.bye-fx .bye-proj:not(.off) .soon{animation:byeSlap .5s cubic-bezier(.34,1.56,.64,1) 1.65s both,byePulse ' + (2 * beat).toFixed(3) + 's ease-in-out 2.2s infinite}',
    '@keyframes byeSlap{0%{transform:rotate(28deg) scale(2.4);opacity:0}100%{transform:rotate(8deg) scale(1);opacity:1}}',
    '@keyframes byePulse{0%,100%{transform:rotate(8deg) scale(1)}50%{transform:rotate(8deg) scale(1.08)}}',
    '.bye-fx .bye-friends img{transform-origin:50% 100%}',
    '.slide.cur.bye-fx .bye-proj:not(.off) .bye-friends img{animation:byeIn .6s cubic-bezier(.34,1.56,.64,1) var(--in) both}',
    '.slide.cur.bye-fx .bye-proj:not(.off) .bye-friends img.star{animation:byeIn .55s cubic-bezier(.2,.8,.3,1) var(--in) both,byeHop3 ' + (3 * beat).toFixed(3) + 's linear var(--hop) 1}',
    '@keyframes byeIn{0%{transform:translateY(160px) scale(.5);opacity:0}100%{transform:none;opacity:1}}',
    '@keyframes byePop{0%{transform:scale(.3) translateY(24px);opacity:0}100%{transform:none;opacity:1}}',
    '@keyframes byeBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}',
    '.bye-fx .bye-note{position:absolute;bottom:-40px;font-style:normal;font-weight:800;opacity:0;pointer-events:none}',
    '.slide.cur.bye-fx.bye-play .bye-note{animation:byeNote 4.4s linear infinite}',
    '@keyframes byeNote{0%{transform:translate(0,0) rotate(-10deg);opacity:0}12%{opacity:.85}50%{transform:translate(18px,-260px) rotate(8deg)}88%{opacity:.6}100%{transform:translate(-6px,-520px) rotate(-6deg);opacity:0}}',
    '@media (prefers-reduced-motion: reduce){.bye-fx .bye-say,.bye-fx .bye-proj,.bye-fx .bye-proj *:not(.star),.bye-fx .bye-note{animation:none !important}.slide.cur.bye-fx .bye-proj:not(.off) .bye-friends img.star{animation:byeHop3 ' + (3 * beat).toFixed(3) + 's linear var(--hop) 1 !important}.bye-fx .bye-card .soon{transform:rotate(8deg)}}'
  ].join('\n');
  document.head.appendChild(css);

  // 무대에 떠오르는 음표(인사 무대와 프로젝트 무대 둘 다)
  [sec.querySelector('.bye-stage'), sec.querySelector('.bye-proj')].forEach(function (st) {
    if (!st) return;
    [['♪', 6, 0.0, 34, '#ff7a45'], ['♫', 22, 1.3, 40, '#7b61ff'], ['♪', 48, 2.4, 30, '#3d9a1c'], ['♬', 72, 0.7, 38, '#f5b400'], ['♪', 90, 3.1, 32, '#ff7a45']].forEach(function (n) {
      var i = document.createElement('i'); i.className = 'bye-note'; i.textContent = n[0];
      i.style.left = n[1] + '%'; i.style.animationDelay = n[2] + 's'; i.style.fontSize = n[3] + 'px'; i.style.color = n[4];
      st.appendChild(i);
    });
  });
  // 친구들: 왼쪽부터 차례로 뛰어올라 자리 잡고(--in), 리송 PD · 두근이는 내려앉자마자 세 번 통통(--hop)
  [].forEach.call(sec.querySelectorAll('.bye-friends img'), function (img, i) {
    var t = 2.1 + i * 0.09;
    img.style.setProperty('--in', t.toFixed(2) + 's');
    if (/risong_pd|dugeun/.test(img.getAttribute('src'))) { img.classList.add('star'); img.style.setProperty('--hop', (t + 0.5).toFixed(2) + 's'); }
  });

  // 인사 무대: 가장 나중에 나온(지금 대사하는) 캐릭터만 .talk · .hop. 대사가 넘어가면 .talk만 떼고,
  // .hop은 하던 통 · 통을 끝낸 순간(animationiteration) 떼어 공중에서 뚝 서지 않게 한다. 2027 무대가 열리면 아무도 말하지 않는다.
  var cs = [].slice.call(sec.querySelectorAll('.bye-c')), projEl = sec.querySelector('.bye-proj');
  function talk() {
    var shown = cs.filter(function (c) { return !c.classList.contains('off'); });
    var who = (projEl && !projEl.classList.contains('off')) ? null : shown[shown.length - 1];
    cs.forEach(function (c) {
      var on = c === who;
      if (on && !c.classList.contains('talk')) c.classList.add('talk', 'hop');
      if (!on && c.classList.contains('talk')) c.classList.remove('talk');
      if (c.classList.contains('off') && c.classList.contains('hop')) c.classList.remove('hop');
    });
  }
  cs.forEach(function (c) {
    c.addEventListener('animationiteration', function (e) { if (e.animationName === 'byeTong' && !c.classList.contains('talk')) c.classList.remove('hop'); });
    new MutationObserver(talk).observe(c, { attributes: true, attributeFilter: ['class'] });
  });
  if (projEl) new MutationObserver(talk).observe(projEl, { attributes: true, attributeFilter: ['class'] });
  talk();

  // 배경 음악
  var AU = new Audio('assets/audio/outro_marimba.m4a'); AU.preload = 'auto';
  var VOL = 0.5, on = false, fadeId = 0;
  function fade(to, ms, then) {
    cancelAnimationFrame(fadeId); var from = AU.volume, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / ms); AU.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) fadeId = requestAnimationFrame(step); else if (then) then();
    })(t0);
  }
  function start() { AU.play().then(function () { sec.classList.add('bye-play'); fade(VOL, 900); }).catch(function () {}); }
  function enter() { if (on) return; on = true; try { AU.currentTime = 0; } catch (e) {} AU.volume = 0; start(); }
  function leave() { if (!on) return; on = false; sec.classList.remove('bye-play'); fade(0, 700, function () { if (!on) AU.pause(); }); }
  AU.addEventListener('ended', function () { sec.classList.remove('bye-play'); });
  new MutationObserver(function () { if (sec.classList.contains('cur')) enter(); else leave(); }).observe(sec, { attributes: true, attributeFilter: ['class'] });
  if (sec.classList.contains('cur')) enter();
  var proj = sec.querySelector('.bye-proj');
  if (proj) new MutationObserver(function () {
    if (on && !proj.classList.contains('off') && (AU.ended || AU.currentTime > AU.duration - 8)) { try { AU.currentTime = 0; } catch (e) {} AU.volume = 0; start(); }
  }).observe(proj, { attributes: true, attributeFilter: ['class'] });
  // 주소로 이 장을 바로 열어 자동 재생이 막혔으면, 첫 키 · 클릭에 다시 튼다
  var retry = function () { if (on && AU.paused && !AU.ended) start(); };
  document.addEventListener('keydown', retry, true); document.addEventListener('pointerdown', retry, true);
  window.OUTRO = { audio: AU };
})();
