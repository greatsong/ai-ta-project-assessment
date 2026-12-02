/* 마지막 인사 장(리송 쌤 · 두근이): 두근두근 스튜디오 끝 화면 음악 A '항해 마림바'(다 장조 108, 직접 합성 · 외부 음원 없음)를
   배경으로 깔고, 두 캐릭터가 박자(108 BPM)에 맞춰 통통 튄다.
   - 음악: assets/audio/outro_marimba.m4a(43.6초, 스튜디오 kit/pipeline/outro_synth.py의 악기 · 악보로 6마디 × 3번 + 마침 화음).
     장에 들어오면 서서히 커지고, 장을 떠나면 서서히 줄어 멈춘다. 처음부터 이 장으로 바로 열어 소리가 막히면 첫 키 · 클릭에 다시 튼다.
   - 움직임: 캐릭터는 한 마디의 반(약 1.11초)마다 눌렸다 튀어 오르고(서로 반 박 어긋나게), 말풍선 · '감사합니다'는 튕기듯 나타난다.
     무대에는 음표가 떠오른다. 움직임을 줄이는 설정이면 움직이지 않는다. */
(function () {
  var stage = document.getElementById('stage'); if (!stage) return;
  var sec = [].filter.call(stage.querySelectorAll('section.slide'), function (s) { return s.querySelector('.bye'); })[0];
  if (!sec) return;
  sec.classList.add('bye-fx');

  var beat = 60 / 108;
  var css = document.createElement('style');
  css.textContent = [
    '.bye-fx .bye-stage{position:relative;overflow:hidden}',
    '.bye-fx .bye-c img{transform-origin:50% 100%}',
    '.bye-fx .bye-say{margin-bottom:40px}',   // 튀어 올라도 말풍선에 닿지 않게
    '.slide.cur.bye-fx .bye-c:not(.off) img{animation:byeHop ' + (2 * beat).toFixed(3) + 's cubic-bezier(.33,0,.4,1) infinite}',
    '.slide.cur.bye-fx .bye-c:nth-child(2):not(.off) img{animation-delay:' + beat.toFixed(3) + 's}',
    '@keyframes byeHop{0%{transform:translateY(0) scale(1.06,.94)}14%{transform:translateY(0) scale(.97,1.04)}48%{transform:translateY(-26px) scale(.98,1.03)}82%{transform:translateY(0) scale(1.03,.97)}100%{transform:translateY(0) scale(1.06,.94)}}',
    '.slide.cur.bye-fx .bye-c:not(.off) .bye-say{animation:byePop .65s cubic-bezier(.34,1.56,.64,1) both,byeBob ' + (4 * beat).toFixed(3) + 's ease-in-out .65s infinite}',
    '.slide.cur.bye-fx .bye-end:not(.off) h2{animation:byePop .7s cubic-bezier(.34,1.56,.64,1) both,byeBob ' + (2 * beat).toFixed(3) + 's ease-in-out .7s infinite}',
    '@keyframes byePop{0%{transform:scale(.3) translateY(24px);opacity:0}100%{transform:none;opacity:1}}',
    '@keyframes byeBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}',
    '.bye-fx .bye-note{position:absolute;bottom:-40px;font-style:normal;font-weight:800;opacity:0;pointer-events:none}',
    '.slide.cur.bye-fx.bye-play .bye-note{animation:byeNote 4.4s linear infinite}',
    '@keyframes byeNote{0%{transform:translate(0,0) rotate(-10deg);opacity:0}12%{opacity:.85}50%{transform:translate(18px,-260px) rotate(8deg)}88%{opacity:.6}100%{transform:translate(-6px,-520px) rotate(-6deg);opacity:0}}',
    '@media (prefers-reduced-motion: reduce){.bye-fx .bye-c img,.bye-fx .bye-say,.bye-fx .bye-end h2,.bye-fx .bye-note{animation:none !important}}'
  ].join('\n');
  document.head.appendChild(css);

  // 무대에 떠오르는 음표
  var st = sec.querySelector('.bye-stage');
  [['♪', 6, 0.0, 34, '#ff7a45'], ['♫', 22, 1.3, 40, '#7b61ff'], ['♪', 48, 2.4, 30, '#3d9a1c'], ['♬', 72, 0.7, 38, '#f5b400'], ['♪', 90, 3.1, 32, '#ff7a45']].forEach(function (n) {
    var i = document.createElement('i'); i.className = 'bye-note'; i.textContent = n[0];
    i.style.left = n[1] + '%'; i.style.animationDelay = n[2] + 's'; i.style.fontSize = n[3] + 'px'; i.style.color = n[4];
    st.appendChild(i);
  });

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
  // 주소로 이 장을 바로 열어 자동 재생이 막혔으면, 첫 키 · 클릭에 다시 튼다
  var retry = function () { if (on && AU.paused && !AU.ended) start(); };
  document.addEventListener('keydown', retry, true); document.addEventListener('pointerdown', retry, true);
  window.OUTRO = { audio: AU };
})();
