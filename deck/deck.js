/* 발표 엔진: content/slides.js의 SLIDES를 그려 단계별로 넘긴다.
   키: → · 스페이스 · 클릭 = 다음 단계, ← = 이전, Home·End, N = 발표자 노트, O = 전체 보기, F = 전체 화면
   주소: #/쪽/단계 (예: #/6/2). 슬라이드의 [data-s="k"] 요소는 k단계부터 보인다.
   청중: 주소에 ?for=info → 정보 교사판(기술 장 포함), 없으면 일반 교사판(tech: true 장은 건너뜀).
   일반 교사판에서 T = 기술 장 펼치기/접기(질문이 나왔을 때), 전체 보기(O)에서는 언제나 고를 수 있다. */
(function () {
  var AUD = window.AUD || 'all';
  var S = (window.SLIDES || []).filter(function (s) { return !s.only || s.only === AUD; }), ST = window.STATS || {};
  var showTech = AUD === 'info';
  var W = window.WIDGETS || {};
  var stage = document.getElementById('stage');
  var cur = 0, step = 0, inited = {};

  // 슬라이드 만들기
  S.forEach(function (s, i) {
    var el = document.createElement('section');
    el.className = 'slide';
    el.dataset.i = i;
    el.innerHTML = (typeof s.html === 'function' ? s.html(ST) : s.html);
    s.el = el;
    s._st0 = s.steps || 0; s.steps = Math.max(s._st0, maxStep(el));
    stage.appendChild(el);
  });
  function maxStep(el) {
    var m = 0;
    el.querySelectorAll('[data-s]').forEach(function (x) { m = Math.max(m, +x.dataset.s || 0); });
    el.querySelectorAll('[data-u]').forEach(function (x) { m = Math.max(m, +x.dataset.u || 0); });
    el.querySelectorAll('[data-pan]').forEach(function (x) { x.dataset.pan.split(',').forEach(function (p) { m = Math.max(m, +p.split(':')[0] || 0); }); });
    return m;
  }

  // 보이는 장의 순서(일반 교사판은 기술 장을 건너뛴다)
  var order = [];
  function rebuild() {
    order = []; S.forEach(function (s, i) { if ((showTech || !s.tech) && !s.hidden) order.push(i); });
    if (order.indexOf(cur) < 0) { var k = 0; order.forEach(function (i, n) { if (i <= cur) k = n; }); cur = order[k]; step = 0; }
    S.forEach(function (s) { s.el.classList.toggle('tech-on', !!s.tech); });
  }
  function pos() { return order.indexOf(cur); }

  // 머리(섹션 칩)·바닥
  var bar = document.createElement('div');
  bar.id = 'bar';
  var secs = [];
  S.forEach(function (s, i) { if (s.sec && secs.indexOf(s.sec) === -1) secs.push(s.sec); });
  bar.innerHTML = '<span class="brand">AI <b>조교</b>와 함께하는 구술평가</span>' + secs.map(function (x) {
    return '<button class="sec" type="button" data-sec="' + x + '">' + x + '</button>';
  }).join('') + '<span class="sp"></span><span class="aud ' + AUD + '">' + (AUD === 'info' ? '정보 교사판' : '일반 교사판') + '</span><span class="techst"></span>';
  stage.appendChild(bar);
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('.sec'); if (!b) return;
    var i = S.findIndex(function (s, n) { return s.sec === b.dataset.sec && order.indexOf(n) >= 0; }); if (i >= 0) go(i, 0);
  });
  var foot = document.createElement('div');
  foot.id = 'foot';
  foot.innerHTML = '<span class="keys">→ 다음 · ← 이전 · N 노트 · O 전체 · E 편집' + (AUD === 'info' ? '' : ' · T 기술 장') + '</span><span class="prog"><i></i></span><span class="num"></span>';
  stage.appendChild(foot);

  // 노트·전체 보기·확대
  var notes = document.createElement('div'); notes.id = 'notes'; document.body.appendChild(notes);
  var ov = document.createElement('div'); ov.id = 'overview'; document.body.appendChild(ov);
  var zoom = document.createElement('div'); zoom.id = 'zoom'; document.body.appendChild(zoom);
  zoom.addEventListener('click', function () { zoom.classList.remove('on'); });
  stage.addEventListener('click', function (e) {
    var img = e.target.closest('.shot, .phone, .frame');
    if (img) {
      var src = img.tagName === 'IMG' ? img.src : img.querySelector('img').src;
      zoom.innerHTML = '<img alt="" src="' + src + '">'; zoom.classList.add('on'); zoom.scrollTop = 0;
      e.stopPropagation(); return;
    }
    if (e.target.closest('button, a, input, label, select, .nonext')) return;
    next();
  });
  function buildOverview() {
    ov.innerHTML = '<div class="grid">' + S.map(function (s, i) {
      var n = order.indexOf(i), hid = n < 0;
      return '<button type="button" data-i="' + i + '" class="' + (i === cur ? 'cur' : '') + (hid ? ' hid' : '') + '"><small>' + (s.hidden ? '숨김' : hid ? '건너뜀' : (n + 1)) + ' · ' + (s.sec || '') + (s.tech ? ' · <em>기술</em>' : '') + '</small>' + (s.title || '') + '</button>';
    }).join('') + '</div>';
  }
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('button'); ov.classList.remove('on'); if (b) go(+b.dataset.i, 0);
  });

  // 크기 맞추기
  function fit() {
    var k = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    stage.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
  }
  window.addEventListener('resize', fit);
  fit();

  // 이동
  function render(anim) {
    S.forEach(function (s, i) { s.el.classList.toggle('cur', i === cur); });
    var s = S[cur];
    s.el.classList.toggle('anim', !!anim);
    s.el.querySelectorAll('[data-s], [data-u]').forEach(function (x) {
      var k = +(x.dataset.s || 0);
      x.classList.toggle('off', k > step || (x.dataset.u !== undefined && step >= +x.dataset.u));
      x.classList.toggle('dim', !!x.dataset.dimAfter && step >= +x.dataset.dimAfter);
    });
    // 긴 캡처 창: data-pan="단계:이동량" (예: "1:-40%,2:-70%")
    s.el.querySelectorAll('[data-pan]').forEach(function (f) {
      var y = '0';
      f.dataset.pan.split(',').forEach(function (p) { var a = p.split(':'); if (+a[0] <= step) y = a[1]; });
      var img = f.querySelector('img'); if (img) img.style.transform = 'translateY(' + y + ')';
    });
    if (s.widget && W[s.widget] && !inited[cur]) { W[s.widget](s.el, ST); inited[cur] = true; }
    if (s.onStep) s.onStep(s.el, step, ST);
    s.el.dispatchEvent(new CustomEvent('step', { detail: step }));
    bar.querySelectorAll('.sec').forEach(function (b) { b.classList.toggle('on', b.dataset.sec === s.sec); b.hidden = !order.some(function (i) { return S[i].sec === b.dataset.sec; }); });
    var p = pos(), shown = p >= 0 ? p + 1 : '+';
    foot.querySelector('.num').textContent = shown + ' / ' + order.length + (s.steps ? '  ·  ' + step + '/' + s.steps : '');
    foot.querySelector('.prog i').style.width = ((Math.max(p, 0) + (s.steps ? step / (s.steps + 1) : 0)) / (order.length - 1 || 1) * 100) + '%';
    bar.querySelector('.techst').textContent = AUD !== 'info' && showTech ? '기술 장 펼침' : '';
    s.el.classList.toggle('is-tech', !!s.tech);
    notes.innerHTML = '<h4>' + shown + '. ' + (s.title || '') + ' · 발표자 노트</h4>' + (s.notes || '').split('\n').filter(Boolean).map(function (p) { return '<p>' + p + '</p>'; }).join('');
    try { if (p >= 0) history.replaceState(null, '', location.search + '#/' + (p + 1) + (step ? '/' + step : '')); } catch (e) {}
    if (ov.classList.contains('on')) buildOverview();
  }
  function go(i, st, anim) {
    cur = Math.max(0, Math.min(S.length - 1, i)); step = Math.max(0, Math.min(S[cur].steps || 0, st)); render(anim);
  }
  // 다음·이전은 보이는 장 순서를 따른다(건너뛴 기술 장을 전체 보기로 열었으면 그 자리에서 앞뒤로)
  function nb(d) {
    var p = pos(); if (p >= 0) return order[p + d];
    var c = order.filter(function (i) { return d > 0 ? i > cur : i < cur; }); return d > 0 ? c[0] : c[c.length - 1];
  }
  function next() { var s = S[cur]; if (step < (s.steps || 0)) go(cur, step + 1, true); else { var n = nb(1); if (n !== undefined) go(n, 0, false); } }
  function prev() { if (step > 0) go(cur, step - 1, true); else { var n = nb(-1); if (n !== undefined) go(n, S[n].steps || 0, false); } }
  function toggleTech() { if (AUD === 'info') return; showTech = !showTech; rebuild(); render(); }
  // 쪽 번호(#/n)는 보이는 순서의 n번째, DECK.go는 SLIDES 안의 번호
  function goPos(n, st) { n = Math.max(0, Math.min(order.length - 1, n)); go(order[n], st); }
  window.DECK = { go: go, goPos: goPos, next: next, prev: prev, cur: function () { return { slide: cur, pos: pos(), step: step, steps: S[cur].steps || 0 }; },
                  count: S.length, order: function () { return order.slice(); }, aud: AUD,
                  steps: S.map(function (s) { return s.steps || 0; }), toggleTech: toggleTech,
                  refresh: function () { S.forEach(function (s) { s.steps = Math.max(s._st0 || 0, maxStep(s.el)); }); var c = cur, st = step; rebuild(); cur = c; step = Math.min(st, S[cur].steps || 0); render(); },
                  slides: S };

  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    var k = e.key;
    // 확대 창·전체 보기가 열려 있으면 뒤의 장을 넘기지 않고 창을 닫는다
    if (zoom.classList.contains('on') || ov.classList.contains('on')) {
      if (k === 'Escape' || k === 'ArrowRight' || k === 'ArrowLeft' || k === ' ' || k === 'Enter' || k === 'Backspace' || (zoom.classList.contains('on') && /^(o|O|ㅐ)$/.test(k))) {
        e.preventDefault(); zoom.classList.remove('on'); ov.classList.remove('on'); return;
      }
      if (zoom.classList.contains('on') && /^(PageDown|PageUp|Home|End)$/.test(k)) return;   // 확대한 긴 그림은 스크롤
    }
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); prev(); }
    else if (k === 'Home') goPos(0, 0);
    else if (k === 'End') goPos(order.length - 1, 0);
    else if (k === 't' || k === 'T' || k === 'ㅅ') toggleTech();
    else if (k === 'n' || k === 'N' || k === 'ㅜ') notes.classList.toggle('on');
    else if (k === 'o' || k === 'O' || k === 'ㅐ') { buildOverview(); ov.classList.toggle('on'); }
    else if (k === 'f' || k === 'F' || k === 'ㄹ') { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {}); else document.exitFullscreen(); }
    else if (k === 'Escape') { zoom.classList.remove('on'); ov.classList.remove('on'); }
  });
  // 손으로 넘기기
  var tx = null;
  stage.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) { if (tx === null) return; var d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) (d < 0 ? next : prev)(); tx = null; });

  function fromHash() {
    var m = location.hash.match(/#\/(\d+)(?:\/(\d+))?/);
    return m ? [+m[1] - 1, m[2] ? +m[2] : 0] : null;
  }
  // 주소창에서 #/쪽/단계만 바꿔도 그 자리로 간다(render의 replaceState는 이 이벤트를 부르지 않는다)
  window.addEventListener('hashchange', function () {
    var h = fromHash(); if (h && (h[0] !== pos() || h[1] !== step)) goPos(h[0], h[1]);
  });
  rebuild();
  var h0 = fromHash();
  goPos(h0 ? h0[0] : 0, h0 ? h0[1] : 0);
})();
