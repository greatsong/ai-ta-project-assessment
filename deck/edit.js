/* 손으로 고치기: E 키(또는 바닥의 ✎ 편집) → 지금 장의 글자를 눌러 고치고 [저장].
   편집 띠에서: 이 장 숨기기/다시 보이기 · 장 전환 효과 · 고른 덩어리가 나타나는 순서.
   고친 것은 content/edits.json 에 쌓인다:
     t  {"장 제목#번호": "고친 글(HTML)"}   n  {"장 제목": "발표자 노트"}
     h  ["숨긴 장 제목", …]                  fx {"장 제목": "fade" | "slide" | "zoom"}
     s  {"장 제목@번호": 나타나는 클릭 순서(0 = 처음부터)}
   원본(content/slides.js)은 그대로 두고, 불러올 때 이 파일로 덧씌운다.
   claude.ai 링크에서는 저장하면 링크에 새 판으로 올라가고, 이 맥의 미리보기에서는 이 브라우저에만 임시로 남는다. */
(function () {
  var D = window.DECK; if (!D) return;
  var stage = document.getElementById('stage');
  var notesEl = document.getElementById('notes');
  var SL = window.SLIDES || [];
  var EDITS = blank();
  var ORIG = {}, ORIGS = {}, NOTES0 = {};
  var editing = false, dirty = false, snap = null, selEl = null;
  var LS = 'deck-edits-draft';
  function blank() { return { t: {}, n: {}, h: [], fx: {}, s: {} }; }
  function norm(E) { E = E || {}; return { t: E.t || {}, n: E.n || {}, h: E.h || [], fx: E.fx || {}, s: E.s || {} }; }
  function titleOf(sec) { var s = SL[+sec.dataset.i] || {}; return s.title || ('장' + sec.dataset.i); }
  function slideOf(sec) { return SL[+sec.dataset.i]; }

  // 고칠 수 있는 글 덩어리(겹치면 바깥 것 하나)와, 나타나는 순서를 정할 수 있는 덩어리
  var SEL = 'h2, h3, p, li, q, dt, dd, .cq, .st-band, .bye-say, .wk-lab, .recnote, .say, .ln > span:last-child, .wkx div, .c4-m b, .cast b, .cast span, .ttl .tag, .when, .chip, .pv-strip span, .scn-chip, .lab, .cap, .pz-p b, .sg small, .pz-s small, .ev small, .ev span, .bye-c > b, .bye-end h2, .card h3, .card p, .ick > div, .rec header b, .rec header .k, .big, td, th';
  var BLK = '[data-s], [data-u], .rec, .card, .sg, .ev, .pv, .pz, .pf, .cs-pic, .cast > div, .bye-c, .bye-end, .shotbox, .phone, .frame, .v3, .sb, .nx, .lead, .cq, .st-band, .recnote, .wkx, .c4-line';
  var keyOf = {}, blkOf = {};
  document.querySelectorAll('#stage .slide').forEach(function (sec) {
    var title = titleOf(sec), n = 0, m = 0;
    sec.querySelectorAll(SEL).forEach(function (el) {
      if (el.closest('[data-ek]') || el.closest('.play') || el.querySelector('[data-ek]')) return;
      if (!el.textContent.trim()) return;
      var k = title + '#' + (n++);
      el.dataset.ek = k; ORIG[k] = el.innerHTML; keyOf[k] = el;
    });
    sec.querySelectorAll(BLK).forEach(function (el) {
      if (el.closest('.ttl')) return;
      var k = title + '@' + (m++);
      el.dataset.fk = k; blkOf[k] = el; ORIGS[k] = el.dataset.s === undefined ? null : el.dataset.s;
    });
    NOTES0[title] = (slideOf(sec) || {}).notes || '';
  });

  // 허용하는 꾸밈만 남기기(굵게·기울임·형광펜·줄바꿈)
  function clean(html) {
    var box = document.createElement('div'); box.innerHTML = html;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) return;
        if (c.nodeType !== 1) { c.remove(); return; }
        var tag = c.tagName.toLowerCase();
        walk(c);
        if (['b', 'strong', 'i', 'em', 'br', 'small'].indexOf(tag) >= 0) {
          Array.prototype.slice.call(c.attributes).forEach(function (a) { c.removeAttribute(a.name); });
        } else if (tag === 'span' && /\bhl\b/.test(c.className)) {
          Array.prototype.slice.call(c.attributes).forEach(function (a) { if (a.name !== 'class') c.removeAttribute(a.name); });
          c.className = 'hl';
        } else {
          while (c.firstChild) c.parentNode.insertBefore(c.firstChild, c);
          c.remove();
        }
      });
    })(box);
    return box.innerHTML.replace(/&nbsp;/g, ' ').trim();
  }

  function setStep(el, v) { if (v === null || v === undefined || +v === 0) delete el.dataset.s; else el.dataset.s = String(+v); }
  function applyFx() {
    document.querySelectorAll('#stage .slide').forEach(function (sec) {
      sec.classList.remove('fx-fade', 'fx-slide', 'fx-zoom');
      var f = EDITS.fx[titleOf(sec)]; if (f) sec.classList.add('fx-' + f);
    });
  }
  function apply() {
    Object.keys(EDITS.t).forEach(function (k) { if (keyOf[k]) keyOf[k].innerHTML = clean(EDITS.t[k]); });
    Object.keys(EDITS.s).forEach(function (k) { if (blkOf[k]) setStep(blkOf[k], EDITS.s[k]); });
    SL.forEach(function (s) {
      if (typeof EDITS.n[s.title] === 'string') s.notes = EDITS.n[s.title];
      s.hidden = EDITS.h.indexOf(s.title) >= 0;
    });
    applyFx();
    D.refresh();
  }

  // 불러오기: 링크(또는 미리보기 서버)의 edits.json, 미리보기에서는 이 브라우저의 임시 저장분을 그 위에
  fetch('content/edits.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    .then(function (E) {
      EDITS = norm(E);
      if (!hasClaude()) { try { var d = JSON.parse(localStorage.getItem(LS) || 'null'); if (d) EDITS = norm(d); } catch (e) {} }
      apply();
    });

  function hasClaude() { return !!(window.claude && window.claude.use); }
  var artP = null;
  function art() { if (!artP) artP = hasClaude() ? window.claude.use('artifact') : Promise.resolve(null); return artP; }

  // 편집 띠
  var bar = document.createElement('div'); bar.id = 'editbar';
  bar.innerHTML = '<b>편집 중</b>' +
    '<button type="button" data-a="hide">이 장 숨기기</button>' +
    '<label>전환 <select id="fxsel"><option value="">없음</option><option value="fade">서서히</option><option value="slide">밀기</option><option value="zoom">확대</option></select></label>' +
    '<label class="stl">고른 덩어리 <select id="stsel" disabled><option value="0">처음부터 보임</option><option value="1">1번째 클릭에</option><option value="2">2번째 클릭에</option><option value="3">3번째 클릭에</option><option value="4">4번째 클릭에</option><option value="5">5번째 클릭에</option><option value="6">6번째 클릭에</option></select></label>' +
    '<button type="button" data-a="undo">이 장 원래대로</button><button type="button" data-a="cancel">취소</button><button type="button" data-a="save" class="pri">저장</button>' +
    '<span class="msg"></span>';
  document.body.appendChild(bar);
  var msg = bar.querySelector('.msg'), fxsel = bar.querySelector('#fxsel'), stsel = bar.querySelector('#stsel'), hideBtn = bar.querySelector('[data-a=hide]');
  function say(t) { msg.textContent = t; }

  // 바닥에 ✎ 단추
  var foot = document.getElementById('foot');
  var pen = document.createElement('button'); pen.type = 'button'; pen.id = 'penbtn'; pen.textContent = '✎ 편집'; pen.title = '고치기 (E)';
  foot.insertBefore(pen, foot.firstChild);
  pen.addEventListener('click', function (e) { e.stopPropagation(); toggle(); });

  function curSec() { return stage.querySelector('.slide.cur'); }
  function syncBar() {
    var sec = curSec(); if (!sec) return; var t = titleOf(sec);
    fxsel.value = EDITS.fx[t] || '';
    hideBtn.textContent = EDITS.h.indexOf(t) >= 0 ? '이 장 다시 보이기' : '이 장 숨기기';
    if (selEl && !sec.contains(selEl)) select(null);
  }
  function setEditable(on) {
    document.querySelectorAll('[data-ek]').forEach(function (el) { if (on) el.setAttribute('contenteditable', 'true'); else el.removeAttribute('contenteditable'); });
    if (on) { notesEl.classList.add('on'); notesEl.setAttribute('contenteditable', 'true'); } else notesEl.removeAttribute('contenteditable');
  }
  function snapshot() { return JSON.parse(JSON.stringify(collect())); }
  function toggle() {
    if (!editing) {
      editing = true; dirty = false; snap = snapshot();
      document.body.classList.add('editing'); setEditable(true); syncBar();
      say('글자를 눌러 고치세요. 덩어리를 누르면 나타나는 순서를 정할 수 있습니다.');
      art().then(function (a) { if (!a) say('이 화면에서는 저장하면 이 브라우저에만 임시로 남습니다. claude.ai 링크에서 고치면 링크에 바로 저장됩니다.'); });
    } else if (!dirty) { stop(); }
    else say('고친 내용이 있습니다. [저장] 또는 [취소]를 눌러 주세요.');
  }
  function stop() { editing = false; select(null); document.body.classList.remove('editing'); setEditable(false); notesEl.classList.remove('on'); }

  // 덩어리 고르기 → 나타나는 순서
  function select(el) {
    if (selEl) selEl.classList.remove('fk-sel');
    selEl = el; stsel.disabled = !el;
    if (el) { el.classList.add('fk-sel'); stsel.value = String(Math.min(6, +(el.dataset.s || 0))); }
  }
  stage.addEventListener('click', function (e) {
    if (!editing) return;
    e.stopPropagation();
    var el = e.target.closest('[data-fk]'); if (el && curSec() && curSec().contains(el)) select(el);
  }, true);
  stsel.addEventListener('change', function () {
    if (!selEl) return; setStep(selEl, +stsel.value); dirty = true; D.refresh();
    say(+stsel.value ? stsel.value + '번째 클릭에 나타나게 했습니다.' : '처음부터 보이게 했습니다.');
  });
  fxsel.addEventListener('change', function () {
    var t = titleOf(curSec()); if (fxsel.value) EDITS.fx[t] = fxsel.value; else delete EDITS.fx[t];
    applyFx(); dirty = true; say(fxsel.value ? '이 장에 들어올 때 효과를 넣었습니다.' : '전환 효과를 뺐습니다.');
  });

  // 고친 글을 받아 두기
  stage.addEventListener('input', function (e) { if (editing && e.target.closest('[data-ek]')) dirty = true; });
  notesEl.addEventListener('input', function () {
    if (!editing) return; dirty = true;
    var s = slideOf(curSec()); if (!s) return;
    var ps = notesEl.querySelectorAll('p');
    s.notes = ps.length ? Array.prototype.map.call(ps, function (p) { return p.textContent.trim(); }).filter(Boolean).join('\n') : notesEl.textContent.trim();
  });
  new MutationObserver(function () { if (editing && notesEl.getAttribute('contenteditable') !== 'true') notesEl.setAttribute('contenteditable', 'true'); })
    .observe(notesEl, { childList: true });

  function collect() {
    var E = blank();
    Object.keys(keyOf).forEach(function (k) { var h = clean(keyOf[k].innerHTML); if (h !== clean(ORIG[k])) E.t[k] = h; });
    Object.keys(blkOf).forEach(function (k) { var v = blkOf[k].dataset.s === undefined ? null : blkOf[k].dataset.s; if (v !== ORIGS[k]) E.s[k] = v === null ? 0 : +v; });
    SL.forEach(function (s) { if ((s.notes || '') !== NOTES0[s.title]) E.n[s.title] = s.notes || ''; if (s.hidden) E.h.push(s.title); });
    E.fx = JSON.parse(JSON.stringify(EDITS.fx));
    return E;
  }
  function restore(E) {
    Object.keys(keyOf).forEach(function (k) { keyOf[k].innerHTML = E.t[k] !== undefined ? clean(E.t[k]) : ORIG[k]; });
    Object.keys(blkOf).forEach(function (k) { setStep(blkOf[k], E.s[k] !== undefined ? E.s[k] : ORIGS[k]); });
    SL.forEach(function (s) { s.notes = E.n[s.title] !== undefined ? E.n[s.title] : NOTES0[s.title]; s.hidden = E.h.indexOf(s.title) >= 0; });
    EDITS.fx = JSON.parse(JSON.stringify(E.fx)); EDITS.h = E.h.slice(); applyFx(); D.refresh();
  }

  bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    var a = b.dataset.a, sec = curSec();
    if (a === 'cancel') { restore(snap); stop(); return; }
    if (a === 'hide') {
      var s = slideOf(sec); if (!s) return;
      s.hidden = !s.hidden; EDITS.h = SL.filter(function (x) { return x.hidden; }).map(function (x) { return x.title; });
      dirty = true; D.refresh(); syncBar(); setEditable(true);
      say(s.hidden ? '이 장을 발표 순서에서 뺐습니다. 전체 보기(O)에서 골라 다시 보이게 할 수 있습니다.' : '이 장을 다시 발표 순서에 넣었습니다.');
      return;
    }
    if (a === 'undo') {
      var t = titleOf(sec);
      sec.querySelectorAll('[data-ek]').forEach(function (el) { el.innerHTML = ORIG[el.dataset.ek]; });
      sec.querySelectorAll('[data-fk]').forEach(function (el) { setStep(el, ORIGS[el.dataset.fk]); });
      var s2 = slideOf(sec); if (s2) { s2.notes = NOTES0[t]; s2.hidden = false; }
      delete EDITS.fx[t]; EDITS.h = SL.filter(function (x) { return x.hidden; }).map(function (x) { return x.title; });
      applyFx(); dirty = true; D.refresh(); syncBar(); setEditable(true); say('이 장을 원래대로 돌렸습니다. [저장]을 눌러야 반영됩니다.'); return;
    }
    if (a === 'save') {
      var E = collect(); b.disabled = true; say('저장하는 중…');
      art().then(function (art) {
        if (!art) {
          try { localStorage.setItem(LS, JSON.stringify(E)); } catch (x) {}
          EDITS = E; dirty = false; stop(); toast('이 브라우저에 임시 저장했습니다.');
          return;
        }
        return art.publish({ 'content/edits.json': { content: JSON.stringify(E, null, 1), contentType: 'application/json' } })
          .then(function () { EDITS = E; dirty = false; stop(); toast('저장했습니다. 링크를 여는 사람 모두에게 반영됩니다.'); })
          .catch(function (err) {
            var c = err && err.code;
            if (c === 'conflict') say('다른 곳에서 먼저 저장해 새 판으로 다시 불러옵니다.');
            else if (c === 'not_writer' || c === 'not_granted' || c === 'capability_disabled' || c === 'not_declared') say('이 화면은 읽기 전용이라 저장할 수 없습니다.');
            else if (c === 'rate_limited') say('저장이 잦습니다. 잠시 뒤에 다시 눌러 주세요.');
            else say('저장하지 못했습니다(' + (c || '알 수 없는 오류') + '). 잠시 뒤 다시 눌러 주세요.');
          });
      }).then(function () { b.disabled = false; });
    }
  });

  function toast(t) { var n = document.createElement('div'); n.id = 'edittoast'; n.textContent = t; document.body.appendChild(n); setTimeout(function () { n.remove(); }, 3500); }

  // 글을 쓰는 동안 화살표·스페이스가 장을 넘기지 않게, E로 편집 켜고 끄기
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && t.isContentEditable) { if (e.key === 'Escape') t.blur(); e.stopImmediatePropagation(); return; }
    if (t && t.closest && t.closest('#editbar')) return;
    if ((e.key === 'e' || e.key === 'E' || e.key === 'ㄷ') && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopImmediatePropagation(); toggle(); }
  }, true);
  // 장을 넘기면 새 장도 바로 고칠 수 있게, 띠도 그 장에 맞게
  var lastCur = null;
  new MutationObserver(function () { var c = curSec(); if (editing && c !== lastCur) { lastCur = c; setEditable(true); syncBar(); } })
    .observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });
})();
