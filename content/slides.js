/* 슬라이드 내용. 프로젝트가 진행되면 이 파일과 captures/, content/stats.js만 바꾼다(엔진은 deck/).
   html은 문자열이나 함수(S = stats). [data-s="k"]는 k번째 클릭부터 보인다. notes는 N키 발표자 노트(줄마다 한 문단). */
(function () {
  var C = function (f) { return 'captures/' + encodeURI(f); };
  var shot = function (f, cap, attr) { return '<div class="shotbox"' + (attr || '') + '><div style="display:flex;flex-direction:column;align-items:center;min-height:0"><img class="shot" alt="" src="' + C(f) + '">' + (cap ? '<div class="cap">' + cap + '</div>' : '') + '</div></div>'; };
  var phone = function (f, lab, attr) { return '<div' + (attr || '') + '><div class="phone"><img alt="" src="' + C(f) + '"></div>' + (lab ? '<div class="lab">' + lab + '</div>' : '') + '</div>'; };
  var frame = function (f, cap, pan, w, h, attr) { return '<div' + (attr || '') + ' style="display:flex;flex-direction:column;align-items:center"><div class="frame" style="--fw:' + (w || 900) + 'px;--fh:' + (h || 560) + 'px"' + (pan ? ' data-pan="' + pan + '"' : '') + '><img alt="" src="' + C(f) + '"></div>' + (cap ? '<div class="cap">' + cap + '</div>' : '') + '</div>'; };
  var ttl = function (t, tag, cls) { return '<div class="ttl"><h2>' + t + '</h2>' + (tag ? '<span class="tag ' + (cls || '') + '">' + tag + '</span>' : '') + '</div>'; };
  var done = function (S, id, cls) { var r = (S.oral && S.oral.rounds || []).filter(function (x) { return x.id === id; })[0]; return r ? r.done[cls] || 0 : 0; };
  var teams = function (S, cls) { return S.oral && S.oral.teams ? S.oral.teams[cls] || 0 : 0; };

  // 한 바퀴 네 장의 진행 표시
  var LOOP = ['① 교실', '② 기록·정리', '③ 교사 결정', '④ 학생에게'];
  var ttlL = function (t, k) { return '<div class="ttl"><h2>' + t + '</h2><div class="lp">' + LOOP.map(function (x, i) { return '<span class="' + (i + 1 === k ? 'on' : i + 1 < k ? 'done' : '') + '">' + x + '</span>'; }).join('<i>→</i>') + '</div></div>'; };
  var esc = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var credit = '<div class="credit">옥토캣 모나는 GitHub의 캐릭터</div>';
  // 학생 사례: 이름 표시(주소에 ?anon 이 있으면 실명 대신 '두근이'), 기록 카드
  var NM = /[?&]anon/.test(location.search) ? '두근이' : '마루';
  var rec = function (kind, src, k, body, attr) { return '<div class="rec ' + kind + '"' + (attr || '') + '><header><b>' + src + '</b>' + (k ? (k.indexOf('<button') === 0 ? k : '<span class="k">' + k + '</span>') : '') + '</header><div class="rb">' + body + '</div></div>'; };
  // 실제 녹음 대목(학생 동의 받음, 2026-11-30). ?anon 이면 숨김
  var play = function (f, t) { return /[?&]anon/.test(location.search) ? '' : '<button type="button" class="play" data-a="assets/audio/' + f + '.mp3"><i></i>실제 녹음 ' + t + '</button>'; };
  var oral = function (lines) { return lines.map(function (l) { return '<div class="ln"><span class="who ' + l[0] + '">' + (l[0] === 't' ? '선생님' : NM) + '</span><span>' + l[1] + '</span></div>'; }).join(''); };


  // 재생 버튼: 누르면 재생/멈춤, 장을 넘기면 멈춤
  var AU = null, AB = null;
  function stopAU() { if (AU) { AU.pause(); AU = null; } if (AB) { AB.classList.remove('on'); AB.style.removeProperty('--p'); AB = null; } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.play'); if (!b) return;
    e.stopPropagation();
    if (AB === b) { stopAU(); return; }
    stopAU(); AB = b; AU = new Audio(b.dataset.a); b.classList.add('on');
    AU.addEventListener('timeupdate', function () { if (AU && AU.duration) b.style.setProperty('--p', (AU.currentTime / AU.duration * 100) + '%'); });
    AU.addEventListener('ended', stopAU); AU.play().catch(stopAU);
  }, true);
  setInterval(function () { if (AB && !AB.closest('.slide.cur')) stopAU(); }, 300);

  window.SLIDES = [
  // ── 시작 ─────────────────────────────────────────────
  { sec: '시작', title: '표지', html: function (S) { return '' +
    '<div style="flex:1;display:flex;align-items:center;gap:20px">' +
    '<div style="flex:0 0 730px;display:flex;flex-direction:column;justify-content:center;gap:24px;padding-left:10px">' +
    '<div class="chip" style="align-self:flex-start;background:#fff0eb;border-color:#ffd9cc;color:var(--ai)">진행 중인 수업 사례 · 2026 2학기 『데이터 과학』</div>' +
    '<h1 style="margin:0;font-size:70px;line-height:1.2;letter-spacing:-.03em;font-weight:800">AI 조교와 함께 하는<br>과정중심<br>프로젝트 수업 평가<br><span style="color:var(--muted);font-weight:700;font-size:52px">사례 공유</span></h1>' +
    '<div style="display:flex;gap:12px;align-items:center;font-size:24px;color:var(--muted);flex-wrap:wrap"><b style="color:var(--ink)">당곡고등학교 송석리</b><span>·</span><span>팀 프로젝트 구술 평가와 AI 조교 운영</span></div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><span class="chip" style="color:var(--student)">학생 · 질문하고 검증하고 설명한다</span><span class="chip" style="color:var(--teacher)">교사 · 묻고 결정한다</span><span class="chip" style="color:var(--ai)">AI 조교 · 정리하고 초안을 쓴다</span></div>' +
    '</div>' +
    '<div style="flex:1;min-width:0;height:100%;display:flex;align-items:center;justify-content:center"><img alt="" src="assets/art/cover.webp" style="max-width:100%;max-height:660px;object-fit:contain;animation:coverin .9s ease-out both"></div>' +
    '</div><div class="credit">옥토캣 모나는 GitHub의 캐릭터</div>'; },
    notes: '안녕하십니까. 당곡고등학교에서 데이터 과학을 가르치는 송석리입니다.\n오늘은 지금 진행 중인 팀 프로젝트 수업에서 AI를 조교로 두고 과정 중심 평가를 운영하는 사례를 실제 화면으로 보여 드리겠습니다.\n화면의 학생 정보는 모두 흐리게 처리했습니다. 수치는 오른쪽 위에 적힌 시각에 시스템에서 바로 모은 값입니다.' },

  { sec: '어려움', title: '두 가지 어려움', html: function () {
    var F = function (f, st) { return '<img alt="" src="assets/art/' + f + '.webp" style="' + (st || '') + '">'; };
    return ttl('프로젝트 수업의 두 가지 어려움') +
    '<p class="lead"><b>AI가 결과물을 함께 만드는 지금</b>, 두 어려움은 더 커졌습니다.</p>' +
    '<div class="body" style="gap:26px">' +
      '<div class="card col" data-s="1" style="border-top:8px solid var(--teacher);gap:10px;padding:16px 20px"><h3 class="pain-h">① AI 시대의 구술평가,<br>좋은 건 알지만 어떻게 해야 하지?</h3>' +
        '<div class="pic" style="flex:1;min-height:0">' + F('pain_1', 'object-position:62% 30%') +
          '<span class="scn-chip" style="left:14px;top:14px;color:var(--teacher)">결과물로는 문제해결과정을 평가할 수 없음</span>' +
          '<span class="scn-chip" style="left:14px;bottom:14px;color:var(--ai)">하지만 어떻게 구술평가 과정을 기록하고 정리하지?</span></div>' +'</div>' +
      '<div class="card col" data-s="2" style="border-top:8px solid var(--student);gap:10px;padding:16px 20px"><h3 class="pain-h">② 학생마다<br>피드백하기 어렵다</h3>' +
        '<div class="pic" style="flex:1;min-height:0">' + F('pain_2', 'object-position:50% 45%') +
          '<span class="scn-chip" style="left:14px;top:14px;color:#b46e00">반마다, 팀마다, 프로젝트 단계마다</span>' +
          '<span class="scn-chip wrap" style="left:14px;bottom:14px;color:var(--ai)">구술평가 내용도, 코드도, 문제해결과정도 자세히 쓰라고는 하는데 어떻게 일일이 피드백하지?</span></div></div>' +
    '</div>' +
    ''; },
    notes: '프로젝트 수업을 해 보신 선생님들은 두 가지 어려움을 아실 겁니다.\n첫째, AI가 코드와 보고서를 함께 작성하면 결과물만으로는 학생의 이해 정도를 확인할 수 없습니다. 그래서 학생이 자기 말로 설명하는 구술평가가 필요하다는 점에는 모두 공감하시지만, 실제 운영에 들어가면 즉시 막히는 지점이 생깁니다. 한 반에 열두 팀 정도를 짧은 수업 시간 안에 모두 면담해야 하고, 회차별로 무엇을 물을지, 대화를 어떻게 기록해 근거로 남길지, 그 결과를 이후 피드백으로 어떻게 연결할지까지 막막해지기 때문입니다.\n둘째, 학생마다 피드백하기 어렵습니다. 반마다, 팀마다, 프로젝트 단계마다 구술평가 내용과 코드, 문제해결과정을 자세히 쓰라고 하지만, 그 모두에 일일이 피드백을 쓰기에는 시간이 모자랍니다.' },

  { sec: '해결 흐름', title: '해결의 흐름', widget: 'solve', steps: 4, html: function () {
    var A = function (f) { return 'assets/art/' + f + '.webp'; };
    var arr = function (t, k, c) { return '<div class="f2-arr ' + (c || '') + '" data-s="' + k + '"><span>' + t + '</span><i></i></div>'; };
    return ttl('음성·기록·관찰이 피드백이 되기까지', '해결의 흐름', 'live') +
      '<p class="lead" style="margin-bottom:18px">세 가지 입력을 깃허브와 AI 조교가 정리하고, 교사가 검토한 내용만 학생의 피드백으로 전달됩니다.</p>' +
      '<div class="body nonext f2">' +
        '<div class="f2-st in" data-s="1"><em>입력</em>' +
          '<div class="f2-in"><img alt="" src="' + A('cycle_1_sq') + '"><b>음성</b></div>' +
          '<div class="f2-in"><img alt="" src="' + A('cycle_2_sq') + '"><b>깃허브 기록</b></div>' +
          '<div class="f2-in"><img alt="" class="fig" src="' + A('fig_teacher_read') + '"><b>교사의 관찰</b></div></div>' +
        '<div class="f2-merge" data-s="2"><span>모아서</span><svg viewBox="0 0 78 600" preserveAspectRatio="none">' +
          ['M0,176 C42,176 36,308 78,308', 'M0,308 C40,308 38,308 78,308', 'M0,440 C42,440 36,308 78,308'].map(function (d, i) {
            return '<path d="' + d + '"/><circle r="5"><animateMotion dur="1.8s" begin="' + (i * 0.4) + 's" repeatCount="indefinite" path="' + d + '"/></circle>'; }).join('') + '</svg></div>' +
        '<div class="f2-st org" data-s="2"><em>정리</em><div class="f2-pic"><img alt="" src="' + A('fig_mona') + '" style="height:120px"><img alt="" src="' + A('fig_ai') + '"></div><b class="f2-w">깃허브 + AI 조교</b><p>받아 적고, 요약하고, 초안을 쓴다</p></div>' +
        arr('보고', 3) +
        '<div class="f2-st tc" data-s="3"><em>결정</em><div class="f2-pic"><img alt="" src="' + A('fig_teacher_read') + '"><span class="pb-talk"><i></i><i></i><em>⇄</em></span><img alt="" class="ai" src="' + A('fig_ai') + '"></div><b class="f2-w">교사</b>' +
          '<div class="fl-stamps"><span class="stamp ok">그대로 반영</span><span class="stamp wait">고쳐서 반영</span><span class="stamp no">반영하지 않음</span></div></div>' +
        arr('피드백', 4, 'st') +
        '<div class="f2-st stu" data-s="4"><em>학생</em><div class="f2-scene"><img alt="" src="' + A('cycle_4') + '"></div><b class="f2-w">깃허브 이슈 · 댓글</b><p>피드백이 다음 가이드가 됩니다</p></div>' +
      '</div><div class="credit">옥토캣 모나는 GitHub의 캐릭터</div>'; },
    notes: '먼저 해결의 흐름을 설명드리겠습니다. 입력은 세 갈래로 나뉩니다. 구술 인터뷰의 음성, 학생이 깃허브에 남긴 활동 기록, 그리고 교사의 관찰 내용입니다.\n이 세 가지 입력은 깃허브와 AI 조교가 정리합니다. AI 조교는 음성 녹음 파일을 텍스트로 옮기고, 저장소의 변화 이력을 요약하며, 학생의 강점과 다음 단계를 위한 가이드 초안을 작성합니다. 이 과정에서 학생별 근거는 시간순으로 모아 정리됩니다.\n정리된 결과는 교사에게 보고됩니다. 교사는 AI 조교와 내용을 함께 검토하며, 원문 그대로 반영할지, 수정해 반영할지, 혹은 반영하지 않을지 최종 판단합니다.\n교사가 확정한 내용만 깃허브의 이슈와 댓글을 통해 학생에게 전달됩니다. 학생은 전달된 가이드를 확인하며 스스로 점검하고, 다음 단계로 나아갑니다.' },

  // ── 수업 ─────────────────────────────────────────────
  { sec: '수업 소개', title: '이 수업', html: function (S) {
    var rs = (S.oral || {}).rounds || [];
    var marks = rs.map(function (r) {
      var d = Object.keys(r.done || {}).reduce(function (a, c) { return a + (r.done[c] || 0); }, 0);
      var no = { '①': 1, '②': 2, '③': 3, '④': 4, '③④': '3·4', '⑤': 5 }[r.no] || r.no;
      return '<div class="c4-m done' + (r.no === '최종' ? ' fin' : '') + '"><span>' + no + '</span><b>' + esc(r.title) + '</b></div>';
    }).join('');
    var wk = [['4차시', '앱 만들기 · 데이터 합치기'], ['5차시', '결측치 · 이상치 기준'], ['6차시', '쓸 변수 다시 정하기'], ['7차시', '모델 후보 고르기'], ['8차시', '모델 개선 · 방향 점검'], ['9차시', '평가지표 · 모델 원리'], ['10차시', '포스터']];
    return ttl('『데이터 과학』 5주 팀 프로젝트', '2026 2학기 『데이터 과학』') +
    '<div class="c4" style="gap:18px">' +
      '<div class="c4-line"><div class="c4-start"><img alt="" src="assets/art/fig_students.webp"><b>실습실</b><small>프로젝트 과정 살펴보기</small></div><i class="c4-go"></i>' +
        '<div class="c4-bar"><div class="c4-lab">구술 인터뷰 다섯 번</div><div class="c4-ms">' + marks + '</div></div></div>' +
      '<div data-s="1"><div class="wk-lab">수업 시간에는 팀이 AI와 함께 만들고, 끝나기 전에 log 네 줄을 남깁니다 · 한 팀의 실제 차시 제목</div>' +
        '<div class="wkx">' + wk.map(function (w) { return '<div><small>' + w[0] + '</small>' + w[1] + '</div>'; }).join('') + '</div></div>' +
    '</div>'; },
    notes: '사례를 간단히 소개합니다. 공통 수업을 마친 뒤 2~3명씩 팀을 짜고, 팀마다 질문 하나와 깃허브 저장소 하나로 5주를 보냅니다.\n그 사이에 구술 인터뷰를 다섯 번 합니다. 위 막대가 그 다섯 차례입니다. 지금은 3·4회차 개인 인터뷰까지 마쳤습니다. 5회차와 최종 포스터 문답이 남았습니다.\n아래는 한 팀이 저장소에 남긴 차시 제목입니다. 수업 시간에는 팀이 AI와 함께 앱을 만들고 분석합니다. 끝나기 전에는 log 네 줄을 남깁니다.' },

  // ── 두근이의 5주 ─────────────────────────────────────
  { sec: '학생 사례', title: '오늘의 주인공', html: function () { return '' +
    ttl('오늘의 주인공', 'B반 · 인파기상청 팀') +
    '<div class="cast">' +
      '<div class="m"><img alt="" src="assets/art/case/dugeun.webp"><b>두근이</b><span>' + NM + ' 역</span><p>2학년, 사람 많은 길을 지날 때마다 생기는 궁금증</p></div>' +
      '<div class="t" data-s="1"><img alt="" src="assets/art/case/chorong.webp"><b>초롱 쌤</b><span>선생님 역</span><p>구술 인터뷰 진행과 평가</p></div>' +
      '<div class="a" data-s="2"><img alt="" src="assets/art/fig_ai.webp"><b>팅커비스</b><span>AI 조교</span><p>인터뷰 받아 적기, 교사가 확인한 조언을 깃허브 이슈로 전달</p></div>' +
    '</div>' +
    '<div class="cq" data-s="3">특정 구역의 유동인구가 변화하면 그 지역의 미세 기후와 환경은 그에 따라 변화하는가?<small>팀 등록 때 적은 질문 · 10월 21일</small></div>'; },
    notes: '이제 한 학생의 5주를 따라가 보겠습니다. 실제 학생의 이야기를 우리 학교 캐릭터 두근이가 대신 연기합니다. 그림은 상상이고, 화면 오른쪽에 나오는 글은 모두 실제 기록입니다.\n초롱 쌤이 선생님 역을 맡고, 팅커비스는 AI 조교로 나옵니다.\n이 팀이 처음 등록한 질문은 이렇습니다. 유동인구가 변하면 그 지역의 미세 기후가 변하는가.' },

  { sec: '학생 사례', title: '고민', html: function () { return '' +
    ttl('유동인구가 밀집하면 그 지역의 환경 수치는 정말 변하는가', '고민 · 10월', 's') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s1_crowd.webp"></div>' +
      '<div class="cs-rec">' +
        rec('log', '팀 저장소 · README.md', '왜 이 주제인가', '<p>' + NM + ': 인파가 몰리는 구역을 지날 때마다 평소보다 <span class="hl">공기가 더 답답하고 온도가 높게 느껴지는 현상</span>에 관심이 생겨서, 이 현상이 단순한 심리적 체감인지 … 명확히 확인하고 싶었다.</p>', ' data-s="1"') +
        rec('log', '팀 저장소 · README.md', '데이터', '<p>서울 열린데이터광장 · 스마트서울 도시데이터 센서(S-DoT) <b>환경정보</b> · <b>유동인구</b> 측정 정보</p><p class="dim">마포구 · 센서가 10분마다 재는 온도·습도·소음과 지나간 사람 수</p>', ' data-s="2"') +
      '</div></div>'; },
    notes: '출발은 길에서 느낀 답답함이었습니다. 사람이 몰리는 곳을 지나면 공기가 답답하고 덥게 느껴집니다. 이게 기분 탓인지 실제로 값이 변하는지 확인해 보고 싶었다고 README에 적었습니다.\n팀은 서울시가 공개한 도시 센서 데이터를 썼습니다. 거리에서 측정한 온도와 습도, 소음, 그곳을 지나간 사람 수가 담겨 있습니다.' },

  { sec: '학생 사례', title: '첫 구술', html: function () { return '' +
    ttl('구술평가로 결과물에 없는 "왜" 묻기', '① 구술 · 10월 27일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s2_interview1.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '① 구술 · 받아 적은 글', play('c1_why', '0:23'), oral([['t', '이 주제를 고른 이유부터 설명해 주세요.'], ['s', '제가 길을 다닐 때 주변에 인파가 갑자기 많아지면은 좀 답답하고 좀 습한 느낌이 들더라고요. <span class="hl">근데 그게 실제로 습도와 연관이 있는 건지 좀 분석해 보고 싶어서</span> 이 주제를 골랐습니다.']])) +
        '<div class="rec issue" data-s="1"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 ① 이후: 강점과 다음 단계 가이드</b><span class="k">같은 날 · 이슈 #1</span></header><div class="rb">' +
          '<p><b>인터뷰에서 보인 강점</b></p><p>주제를 고른 이유를 묻자, 길에서 사람이 갑자기 많아지면 답답하고 습한 느낌이 드는데 그것이 실제로 습도와 관련이 있는지 분석해 보고 싶다고 답했습니다. <span class="hl">몸으로 느낀 것을 습도 평균이라는 측정값으로 확인할 수 있는 질문으로 바꾸었습니다.</span></p></div></div>' +
        '<p class="recnote" data-s="2">구술 3분 → 받아 적기 → AI 조교 초안 → 교사 확인 → 당일 팀 저장소에 게시</p>' +
      '</div></div>'; },
    notes: '첫 구술에서 저는 왜 이 주제를 골랐는지 물었습니다. 학생은 사람이 많은 길을 지날 때 느낀 습한 기운을 이야기했어요. 그 느낌이 습도와 어떤 관계가 있는지 궁금했다고 합니다. 학생의 목소리로 들어 보시죠.\nAI 조교는 3분 동안 나눈 대화를 받아 적고, 학생의 강점이 드러난 대목을 골라 초안을 썼습니다. 제가 확인하고 그날 팀 저장소에 이슈로 올렸습니다. 몸으로 느낀 것을 측정값으로 확인할 수 있는 질문으로 바꾼 점을 짚어 줬습니다.\n학생은 자기 질문이 왜 좋은지를 그날 바로 글로 받아 봅니다. 이 질문이 다섯 주 프로젝트의 뼈대가 됩니다.' },

  { sec: '학생 사례', title: '데이터 잇기', html: function () { return '' +
    ttl('실제 데이터를 기반으로 스스로 기준 세우기', '문제 해결 · 11월 3~4일', 's') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s3_sensors.webp"></div>' +
      '<div class="cs-rec">' +
        rec('log', 'log/01.md · ' + NM, '4차시', '<ul><li><b>오늘 결정한 것:</b> 두 API를 병합하기 위해, 두 API가 시리얼 체계가 다르고, 날짜 표기 방식이 달라서 <span class="hl">행정동, 자치구, 시간으로 병합했다.</span></li></ul>', ' data-s="1"') +
        rec('log', 'log/01.md · ' + NM, 'AI에게 보낸 프롬프트(원문)', '<ul><li>… 시간대 필터링이랑 지역값을 건드려도 아무런 표에 변화가 없어.. 그리고 그래프 보여주는 부분은 아예 오류가 나버렸거든? … 날짜도 선택할수 있게 해야지.</li><li><b>느낀 점:</b> 생각보다 AI 프롬프트를 꼼꼼히 작성하지 않으면 안될것같다는걸 느꼈다.</li></ul>', ' data-s="2"') +
      '</div></div>'; },
    notes: '먼저 사람 수를 센 자료와 주변 환경을 측정한 자료를 합쳐야 했습니다. 두 센서는 번호 체계도, 날짜를 적는 방식도 달랐습니다. 그대로 합쳐 보니 한 줄도 연결되지 않았습니다.\n학생은 동네와 시간을 공통 기준으로 삼아 두 데이터를 합치기로 정했습니다.\n아래는 학생이 AI에게 보낸 요청입니다. 필터를 바꿔도 표가 그대로인 문제를 짚고, 날짜도 고를 수 있게 해 달라고 했습니다. 수업 뒤에는 프롬프트를 꼼꼼히 써야겠다고 적었습니다.' },

  { sec: '학생 사례', title: '팅커비스의 조언', html: function () { return '' +
    ttl('AI의 조언도 따져 보고 고르기', '팅커비스 이슈 · 10월 27일', 'ai') +
    '<div class="cs two"><div class="cs-pic" style="position:relative"><img alt="" src="assets/art/case/s4_tinker.webp"><img alt="" src="assets/art/fig_ai.webp" class="tk-over"></div>' +
      '<div class="cs-rec">' +
        '<div class="rec issue"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 ① 이후: 강점과 다음 단계 가이드</b><span class="k">이슈 #1</span></header><div class="rb">' +
          '<div class="ick"><i class="on"></i><div>두 데이터를 시리얼 번호로 바로 합쳐 행 수를 세어 보세요. … 센서코드 대응표를 거치면 …<em class="keep" data-s="1">→ 따져 보고 자기 방법(행정동·시간)을 유지</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>−40을 센서 오류로 보아 결측으로 처리할지 … 기준을 팀원과 정해 log에 기록해 보세요.<em class="take" data-s="2">→ 처리 기준을 세워 README에</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>하루의 시간 흐름이 두 값을 함께 움직이게 하는지 살펴보고, 시간대를 입력 열로 넣을지 …<em class="take" data-s="2">→ 시각을 입력으로, 기준선은 시각별 평균</em></div></div>' +
        '</div></div>' +
        rec('log', 'log/02.md · ' + NM, '5차시 · 11/4', '<ul><li>이슈 체크리스트에서, 병합 방식을 센서 대응표로 사용하라고 적혀 있었는데, <span class="hl">저번에 정한 행정동, 시간으로 판단하는 방식을 계속 사용하기로 했다.</span></li><li><b>느낀 점:</b> 생각보다 도움되는 부분도 있었지만, 할루시네이션도 있는 부분이 있는것같아서 정확히 판단해야할 것 같다.</li></ul>', ' data-s="1"') +
      '</div></div>'; },
    notes: '첫 구술이 끝난 날, AI 조교 팅커비스가 대화 기록과 저장소를 바탕으로 다음 단계 가이드 초안을 썼습니다. 제가 확인한 뒤 팀 저장소에 이슈로 올렸습니다. 가이드는 세 가지였습니다.\n첫 번째는 센서 코드 대응표로 두 자료를 합쳐 보라는 제안이었습니다. 학생은 제안을 검토한 뒤, 동네와 시간을 기준으로 합치는 자기 방법을 유지했습니다. log에 "도움되는 부분도 있었지만 할루시네이션도 있는 것 같아서 정확히 판단해야 할 것 같다"고 적었습니다. AI의 조언도 따져 보고 고른 것입니다.\n나머지 두 제안은 받아들였습니다. 영하 40도 같은 센서 오류값은 어떻게 처리할지 기준을 정했습니다. 하루 동안 값이 어떻게 달라지는지 살펴본 일은 나중에 모델의 기준선을 정하는 데 쓰였습니다.' },

  { sec: '학생 사례', title: '두 번째 구술', html: function () { return '' +
    ttl('구술평가 과정을 통한 문제해결 개선', '② 구술 · 11월 5일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s6_noise.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '② 구술 · 받아 적은 글 · 08:43', play('c2_noise', '0:20'), oral([['t', '소음이 커질수록 방문자 수는 많아질 것이다. 이게 맞는 거예요?'], ['t', '… 상관관계일 뿐이지 인과관계가 아니 거니까 … 어떤 데이터를 더 우리가 우선하면 좋을지를 좀 발견할 수 있을 것 같고요.']])) +
        '<div class="gap20" data-s="1">20분 뒤</div>' +
        rec('log', 'log/03.md · ' + NM, '09:02', '<ul><li><b>오늘 결정한 것:</b> 오늘 구술평가 도중에, 선생님께 여러 질문을 받았는데, 그때 <span class="hl">소음 데이터 값을 결과값에서 제거하기로 판단했다.</span></li><li><b>느낀 점:</b> 머신러닝을 할때, 선생님이 말했듯 인과관계를 어떻게 구성해서 판단하는지가 중요한것이라는 걸 다시금 깨달았다.</li></ul>', ' data-s="1"') +
        rec('code', 'code/main.py', '', '<span class="c hl"># 후보 환경 열 (소음은 선생님 의견에 따라 제외)</span>', ' data-s="2"') +
      '</div></div>'; },
    notes: '두 번째 구술에서는 그래프를 보며 이야기했습니다. 소음은 사람 수와 관계가 뚜렷해 보였는데, 저는 이렇게 물었습니다. "소음이 커질수록 방문자 수가 많아진다, 이게 맞는 가설이에요?" 사람이 많아져서 소음이 커졌을 가능성도 있잖아요. 그래프만 보고 어느 쪽이 원인인지 말할 수 있을지 물어본 겁니다.\n인터뷰가 끝나고 20분 뒤, 학생은 log에 소음을 결과값에서 빼기로 했다고 적었습니다. 무엇을 원인으로 보고 무엇을 결과로 볼지 잘 생각해야겠다는 말도 덧붙였습니다.\n그 결정은 코드에도 주석으로 남아 있습니다.' },

  { sec: '학생 사례', title: '방향 의심', html: function () { return '' +
    ttl('탐구 과정에서 문제 재정의하기', '분석 · 11월 10~11일', 's') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s7_season.webp"></div>' +
      '<div class="cs-rec">' +
        rec('log', 'log/04.md · ' + NM, '7차시', '<ul><li><b>느낀 점:</b> 모델 평가를 해보는 도중에, 데이터 기간을 <span class="hl">온도 변화가 심했던, 계절 변화가 겹치던 날로 사용하니까</span> 온도 회귀 모델의 평가지표가 이상하게 나와서, 어떤 기간을 사용해야 할지도 판단해야할것같다.</li></ul>') +
        rec('log', 'log/05.md · ' + NM, '8차시', '<ul><li><b>오늘 결정한 것:</b> … 선생님이 유동인구 변화에 따른 환경 변화의 인과관계 분석을, … 환경 변화로 유동인구 변화를 판단해보는 방식도 생각해보라고 하셨다.</li><li><b>느낀 점:</b> <span class="hl">생각보다 처음에 정한 분석 방향성이 잘못되었을 수도 있다고 판단해보는 시간이였다.</span> 어떤 방식으로 질문을 만들어야할지 고민하게 되었다.</li></ul>', ' data-s="1"') +
      '</div></div>'; },
    notes: '모델을 만들기 시작하자 뜻밖의 일이 생겼습니다. 가을에서 겨울로 넘어가던 날의 데이터를 쓰니 평가지표가 크게 흔들렸습니다. 학생은 온도를 흔든 쪽이 사람 수보다 날씨일지 모른다는 걸 알아차렸습니다.\n그다음 시간의 log에는 이렇게 적었습니다. "처음에 정한 분석 방향성이 잘못되었을 수도 있다고 판단해 보는 시간이었다." 질문을 어떻게 만들어야 할지 고민하게 됐다는 말도 함께요.' },

  { sec: '학생 사례', title: '직접 실험', html: function () { return '' +
    ttl('AI의 답을 실험으로 확인하기', '모델 · 11월 12일', 's') +
    '<div class="cs"><div class="cs-pic" style="position:relative"><img alt="" src="assets/art/case/s8_models.webp"><img alt="" src="assets/art/fig_ai.webp" class="tk-over sm"></div>' +
      '<div class="cs-rec">' +
        rec('log', 'log/06.md · ' + NM, '9차시', '<ul><li><b>AI가 준 것 중 고치거나 버린 것과 그 이유:</b> <span class="hl">AI가 가장 좋은 모델이 선형회귀라고 했지만, 하이퍼파라미터를 웹앱에서 직접 수정해서</span> 어떤 모델이 더 좋은지 직접 스스로 판단해보았다.</li><li><b>AI 없이 내가 스스로 한 것:</b> 어떤 모델을 사용하여 판단할지, 스스로 생각해보았다.</li></ul>') +
        rec('log', 'log/06.md · ' + NM, 'AI에게 보낸 프롬프트(원문)', '<ul><li>나는 그래디언트 부스팅으로 설명하고 싶거든? … 그래디언트 부스팅의 원리를 자세히 세세하게 설명해줄래? 그리고 <span class="hl">왜 R제곱과 RMSE는 선택하지 않았는지도 알려줘.</span></li></ul>', ' data-s="1"') +
      '</div></div>'; },
    notes: '모델을 고를 때 AI는 선형 회귀가 가장 좋다고 했습니다. 학생은 그 말을 그대로 받지 않았습니다. 팀이 만든 앱에서 하이퍼파라미터를 직접 바꿔 가며 네 모델을 비교한 뒤, 그래디언트 부스팅을 골랐습니다.\n그리고 구술을 준비하며 AI에게 원리를 자세히 설명해 달라고, 왜 다른 지표는 고르지 않았는지도 알려 달라고 물었습니다. AI를 공부 상대로 삼아 스스로 원리를 익힌 장면입니다.' },

  { sec: '학생 사례', title: '자기 말로', html: function () { return '' +
    ttl('팀 과제 속 각자의 이해 듣기', '③④ 개인 구술 · 11월 24일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s9_explain.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '③④ 개인 구술 · 받아 적은 글', play('c34_gb', '0:17'), oral([['t', '그래디언트 부스팅 원리랑 하이퍼파라미터 내용 설명해 주세요.'], ['s', '그래디언트 부스팅은 처음에는 베이스라인과 똑같이 평균으로 초기 모델을 만드는데요. 그 평균으로 만든 초기 모델의 예측값을 실제값과의 오차를 구해서 이를 잔차라고 하는데요. <span class="hl">이 잔차를 학습하는 결정 트리를 만들어요.</span>']])) +
        rec('oral', '③④ 개인 구술 · 받아 적은 글', '이어서', oral([['s', '하이퍼파라미터는 학습률과 나무 수 깊이 이렇게 세 가지 있는데요. … 나무 수는 이 반복을 총 몇 번 할 수 있는지를 지정하고 그리고 깊이는 이 트리 하나가 몇 번에 질문을 할 수 있는지 …'], ['t', '네 좋아요.']]), ' data-s="1"') +
      '</div></div>'; },
    notes: '3·4회차에는 학생을 한 사람씩 만납니다. 팀 과제라도 모델의 원리는 각자 자기 말로 설명해야 합니다.\n이 학생은 그래디언트 부스팅을 골랐고, 평균으로 시작해서 남은 오차인 잔차를 다음 결정 트리가 학습한다고 설명했습니다. 실제 녹음을 들어 보시겠습니다.\n하이퍼파라미터인 학습률, 나무 수, 깊이의 역할도 구분해서 말했습니다. AI가 코드를 써 줄 수 있어도, 원리는 학생이 자기 말로 설명해야 합니다.' },

  { sec: '학생 사례', title: '피드백에서 결론까지', html: function () {
    var node = function (k, when, who, img, body, au) { return '<div class="cx-n ' + who + '" data-s="' + k + '"><div class="cx-when">' + when + '</div><div class="cx-card"><div class="cx-pic"><img alt="" src="' + img + '"></div><div class="cx-body">' + body + '</div>' + (au || '') + '</div></div>'; };
    var arr = function (k, t) { return '<div class="cx-a" data-s="' + k + '"><span>' + t + '</span><i></i></div>'; };
    return ttl('구술 피드백이 결론으로 이어진 과정', '10월 27일 → 11월 26일', 's') +
    '<div class="cx">' +
      node(1, '① 구술 · 10월 27일', 's', 'assets/art/case/s2_interview1.webp', '<b>학생</b>"인파가 갑자기 많아지면 … 습한 느낌이 들더라고요. 근데 그게 <span class="hl">실제로 습도와 연관이 있는 건지</span> 분석해 보고 싶어서"', play('c1_why', '0:23')) +
      arr(2, '같은 날') +
      node(2, '팅커비스 이슈 #1 · 교사 확인 뒤 게시', 'a', 'assets/art/fig_ai.webp', '<b>다음 단계 가이드</b>"<span class="hl">하루의 시간 흐름</span>이 두 값을 함께 움직이게 하는지 살펴보고, 시간대를 입력 열로 넣을지 … 정해 보세요."') +
      arr(3, '다음 시간부터') +
      node(3, '팀 저장소 · 11월', 's', 'assets/art/case/s8_models.webp', '<b>README · 분석 과정</b>입력: 시각·요일·방문자 수<br>기준선: 평균 예측, <span class="hl">시각별 평균</span>') +
      arr(4, '4주 뒤') +
      node(4, '③④ 개인 구술 · 11월 24일', 's', 'assets/art/case/s9_explain.webp', '<b>학생</b>"저희는 시각별로 예측하기 때문에 <span class="hl">시각별 평균을 베이스라인으로</span> 정했습니다."', play('c34_base', '0:14')) +
      arr(5, '이틀 뒤') +
      node(5, '팀 README · 결론', 'r', 'assets/art/case/s10_result.webp', '<b>우리 팀이 찾아낸 것</b>온도 예측을 좌우한 것은 방문자 수가 아니라 날짜별 날씨. 습하게 느껴지는 것은 <span class="hl">습도 측정값의 변화로 확인되지 않았다.</span>') +
    '</div>'; },
    notes: '이 학생의 5주를 한 줄로 이어 보겠습니다.\n10월 27일 첫 구술에서 학생은 사람이 많아지면 습한 느낌이 드는데 그게 실제로 습도와 관련이 있는지 알고 싶다고 했습니다. 녹음을 들어 보시죠.\n같은 날 팅커비스가 쓰고 제가 확인한 다음 단계 가이드가 팀 저장소에 올라갔습니다. 그중 하나가 하루의 시간 흐름이 두 값을 함께 움직이는지 살펴보라는 것이었습니다.\n팀은 이후 시각을 입력에 넣고, 시각별 평균을 기준선으로 삼았습니다.\n4주 뒤 개인 구술에서 학생은 시각별로 예측하기 때문에 시각별 평균을 베이스라인으로 정했다고 자기 말로 설명했습니다. 이 부분도 들어 보시겠습니다.\n그리고 이틀 뒤 팀은 결론을 냈습니다. 온도를 좌우한 것은 사람 수가 아니라 날씨였고, 처음에 느꼈던 습한 느낌은 습도 측정값으로는 확인되지 않았다. 첫 구술의 질문에 데이터로 답한 것입니다.' },

  { sec: '학생 사례', title: '팀의 분석 과정', tech: true, html: function () { return '' +
    ttl('앱으로 보는 팀의 분석 과정', 'README · 앱') +
    '<div class="body" style="gap:24px"><div class="col" style="flex:0 0 520px">' +
      rec('log', 'README.md · 분석 과정', '', '<ul><li>마포구 환경·유동인구 API 14일치</li><li>정답 = 환경 값, 입력 = 시각·요일·방문자 수. <b>소음 제외</b></li><li>중복·센서 오류값·튀는 값 처리, 행정동×1시간 병합</li><li>시간 순서로 앞 80% 학습, 뒤 20% 테스트</li><li>기준선 두 개: 평균 예측, <b>시각별 평균</b></li><li>후보 네 모델을 같은 입력·같은 분할로 비교, 시간 순서 교차검증</li><li>날씨 효과 제거(그날 평균을 뺌)를 켜야 정상 성능 → "하루 안의 변화 설명력"으로 한정</li></ul>') +
    '</div><div class="col" data-s="1">' +
      '<table class="t"><tr><th>모델</th><th>MAE(℃)</th><th>R²</th></tr>' +
        '<tr><td>평균 예측(기준선)</td><td>1.633</td><td>−0.009</td></tr><tr><td>시각별 평균(기준선)</td><td>1.296</td><td>0.355</td></tr>' +
        '<tr><td>선형 회귀</td><td>1.279</td><td>0.346</td></tr><tr><td>결정 트리</td><td>1.258</td><td>0.387</td></tr><tr><td>랜덤 포레스트</td><td>1.239</td><td>0.427</td></tr>' +
        '<tr class="hl"><td><b>그래디언트 부스팅</b></td><td><b>1.103</b></td><td><b>0.560</b></td></tr></table>' +
      '<p class="recnote">팀 README에 실린 온도 예측 결과입니다. 입력은 시각·요일과 방문자 수입니다. 팀은 시각이 온도 변화를 대부분 설명했고, 방문자 수를 더해도 오차는 조금만 줄었다고 해석했습니다.</p>' +
    '</div></div>'; },
    notes: '정보 선생님들을 위해 분석 과정을 조금 더 보여 드립니다. 팀은 Streamlit 앱 하나에 수집부터 종합 평가까지 탭으로 쌓았습니다.\n비교 기준은 두 가지였습니다. 전체 평균으로 예측하는 방법과 같은 시각의 평균으로 예측하는 방법입니다. 시간 순서대로 자료를 나눈 뒤 같은 입력과 같은 구간으로 네 모델을 비교했습니다. 교차검증도 했습니다.\n계절이 바뀌는 기간에는 모든 모델의 오차가 평균값으로 예측했을 때보다 컸습니다. 날씨의 영향을 줄이려고 그날의 평균값을 빼자 성능이 나아졌습니다. 팀은 해석의 범위도 정했습니다. 이 결과로 설명할 수 있는 건 하루 안의 온도 변화까지라고요.' },

  /*TEAM2*/

  // ── 한 바퀴: 이 과정을 돌린 장치 ─────────────────────────
  { sec: '운영 방법', title: '① 교실', html: '' +
    ttlL('팀당 3분, 아이폰 하나로', 1) +
    '<div class="body" style="align-items:flex-start;gap:30px">' +
      phone('A3_인터뷰_질문.png', '시작 질문 · 꼬리질문 · 지목') + phone('A4_인터뷰_루브릭.png', '루브릭과 평가 요소', ' data-s="1"') +
      '<div style="flex:1;min-width:0" data-s="2">' + frame('C5_학생안내_체크리스트루브릭.png', '학생 공개 페이지: 같은 루브릭', '0:-38%', 640, 540) + '</div>' +
    '</div>',
    notes: '교실에서 저는 아이폰으로 사파리를 열고 교사용 앱을 씁니다. 인터뷰 기록은 구글 시트에, 녹음은 드라이브에 저장됩니다.\n다음 차례 팀을 누르고 녹음을 켠 뒤 시작 질문을 읽습니다. 꼬리질문은 목록에서 고르고, 답할 학생을 지목하면 그 시각이 녹음에 표시됩니다. 팀당 3분입니다.\n학생들은 인터뷰 전에 안내 페이지에서 평가 기준을 봅니다. 제가 앱에서 보는 것과 같은 루브릭입니다.' },

  { sec: '운영 방법', title: '② 기록', html: '' +
    ttlL('받아 적은 글과 학생 log', 2) +
    '<div class="body" style="gap:30px">' +
      '<div class="col" style="flex:0 0 auto;align-items:center"><div><div class="phone" data-pan="2:-31%"><img alt="" src="' + C('A5_기록상세_피드백.png') + '"></div><div class="lab">저장 약 20초 뒤 받아 적은 글</div></div></div>' +
      '<div class="col" style="flex:0 0 430px;gap:14px" data-s="1"><div class="card"><h3>팀원 한 명당 매 차시 log 네 줄</h3><ol style="margin:8px 0 0;padding-left:1.2em;font-size:22px;line-height:1.7"><li>오늘 결정한 것</li><li>AI에게 보낸 프롬프트(원문)</li><li class="log3"><b>AI가 준 것 중 고치거나 버린 것과 그 이유</b></li><li>느낀 점</li></ol></div>' +
        '<div class="quote" style="font-size:24px">구술평가를 준비하면서 많이 읽어봤는데 막상 말할 때 떠오르는 내용이 없어서 아쉬웠다.<small>학생 log의 느낀 점, ① 회차 다음 날</small></div></div>' +
      '<div class="col" style="flex:1;min-width:0" data-s="1">' + shot('G3_학생log.png', '팀 저장소 log (이름·학번 흐림)') + '</div>' +
    '</div>',
    notes: '두 번째는 기록입니다. 교사가 저장을 누르면 그 뒤는 서버가 처리합니다. 실제로 재 보니 저장 약 20초 뒤에 녹음이 드라이브에, 받아 적은 글이 시트에 채워졌습니다.\n학생은 팀 저장소에 log를 씁니다. 팀원 한 명이 수업마다 네 줄씩 씁니다. 제가 가장 눈여겨보는 건 셋째 줄입니다. AI의 답에서 무엇을 고치거나 버렸고, 왜 그렇게 판단했는지 적는 자리입니다.\n실제 학생 기록입니다. 첫 구술 인터뷰 다음 날 한 학생이 "많이 읽어 봤는데 막상 말할 때 떠오르는 내용이 없었다"고 썼습니다. 읽은 것과 설명할 수 있는 것의 차이를 학생 스스로 느낀 장면입니다.' },

  { sec: '운영 방법', title: '③ 교사 결정', html: function () {
    var st = function (k, n, h, p) { return '<div class="pf" data-s="' + k + '"><span>' + n + '</span><h3>' + h + '</h3><p>' + p + '</p></div>'; };
    return ttlL('교사의 확인을 거쳐 나가는 AI 초안', 3) +
    '<div class="body" style="gap:26px"><div class="col pfs" style="flex:1.1">' +
      st(1, '1', 'AI 조교의 초안 작성', '받아 적은 대화와 팀 저장소·데이터를 바탕으로 강점·다음 단계 가이드 초안 작성') +
      st(2, '2', '원문과 나란히 읽는 교사', '초안의 문장마다 녹취와 저장소의 실제 사실인지 확인') +
      '<div class="pf dec" data-s="3"><span>3</span><h3>교사의 선택</h3><div class="fl-stamps"><span class="stamp ok on">그대로 반영</span><span class="stamp wait on">고쳐서 반영</span><span class="stamp no on">반영하지 않음</span></div></div>' +
      st(4, '4', '고른 글만 학생에게', '팀 저장소 이슈로 게시, 제목 앞 \'팅커비스)\'로 AI 작성 표시') +
    '</div><div class="col" style="flex:1" data-s="2">' + shot('A7_깃허브초안.png', '교사 앱: 초안을 읽고 올리기·버리기를 고르는 화면') + '</div></div>' +
    '<div class="st-band" data-s="5">점수는 교사만 매깁니다. 저장소 댓글 초안, 다음 인터뷰 질문 후보, 세특 근거도 교사가 고른 것만 씁니다.</div>'; },
    notes: '세 번째 단계는 교사의 결정입니다. AI 조교는 초안까지만 씁니다.\nAI 조교는 받아 적은 대화와 팀의 저장소, 데이터를 읽고 강점과 다음 단계 가이드의 초안을 씁니다.\n저는 그 초안을 녹취 원문과 나란히 놓고, 문장마다 실제로 있었던 사실인지 확인합니다.\n그리고 그대로 반영할지, 고쳐서 반영할지, 반영하지 않을지를 고릅니다.\n제가 고른 글만 팀 저장소의 이슈로 올라가고, 제목 앞에 팅커비스라는 이름을 붙여 AI가 쓴 글임을 밝힙니다.\n점수는 제가 매기고, 저장소 댓글 초안과 다음 인터뷰 질문 후보, 세특 근거도 제가 고른 것만 씁니다.' },

  { sec: '운영 방법', title: '④ 학생에게', widget: 'marks', html: '' +
    ttlL('구술평가마다 따로 받는 AI 피드백', 4) +
    '<div class="body"><div class="col" style="flex:1.45"><div class="shotbox" id="issueBox" style="position:relative"><img class="shot" alt="" src="' + C('G1_이슈_강점가이드_1.png') + '" style="max-height:600px"></div></div>' +
    '<div class="col" style="flex:1;gap:10px;justify-content:center">' +
      '<div class="card sm" data-s="1"><h3>AI 작성 표기</h3><p>제목과 첫 줄의 \'팅커비스)\' (이 수업의 AI 조교 이름)</p></div>' +
      '<div class="card sm" data-s="2"><h3>인터뷰에서 보인 강점</h3><p>학생이 한 답변과 그 답변이 탐구에서 갖는 의미</p></div>' +
      '<div class="card sm" data-s="3"><h3>다음 단계 가이드</h3><p>저장소와 데이터를 열어 확인한 사실을 바탕으로, 살펴보기·팀원과 정하기·기록하기 체크 목록</p></div>' +
      '<div class="card sm" data-s="4"><h3>AI 검증 안내</h3><p>AI 제안은 직접 검증하고, 그 과정을 깃허브에 기록</p></div>' +
      '<div class="card sm next" data-s="5"><h3>그리고 다시 ① 교실로</h3><p>수업이 없는 날에도 저장소가 바뀌면 댓글 초안 생성, 교사 확인 뒤 게시. 다음 구술은 학생 log를 보고 질문, 다섯 번 뒤 최종 문답</p></div>' +
    '</div></div>',
    notes: '마지막은 학생에게 가는 피드백입니다. 구술평가가 끝나면 점수와는 따로, 그 구술 내용을 바탕으로 한 AI 피드백이 팀에게 갑니다. 화면은 실제로 올린 이슈입니다.\n강점에는 학생이 인터뷰에서 한 답과 그 답이 팀의 탐구에서 어떤 의미가 있는지 적습니다. 다음 단계는 저장소와 데이터를 열어 확인한 내용으로 제안합니다. 팀원들은 체크 목록을 보면서 다음에 할 일을 정합니다. 맨 아래에는 AI 제안을 검증하라는 안내가 붙습니다.\n수업이 없는 날에도 과정은 이어집니다. 수업이 있는 날에는 저녁 6시에 팀 저장소의 변경 사항을 확인합니다. 달라진 내용이 있으면 댓글 초안이 생기고, 제가 확인해서 올립니다. 다음 인터뷰에서는 학생 log에서 나온 질문을 씁니다. 이렇게 구술 인터뷰를 다섯 번 하고, 마지막에는 포스터를 놓고 문답합니다.' },

  { sec: '운영 방법', title: '학생 정보 보호', html: function () {
    var c = function (k, img, h, p) { return '<div class="sf" data-s="' + k + '"><div class="sf-pic"><img alt="" src="assets/art/case/' + img + '.webp"><span class="sf-ok">✓</span></div><h3>' + h + '</h3><p>' + p + '</p></div>'; };
    return ttl('학생 정보를 지키는 운영', '개인정보 보호') +
    '<div class="sfs three">' +
      c(1, 'p1_noai', '개인정보 필터링', '점수와 학생 명단은 AI에 보내지 않고, AI에 보내는 글은 이름을 지워 익명으로 처리') +
      c(2, 'p2_server', '교내 서버 안에서 데이터 처리', '학생을 알아볼 수 있는 정보는 교내 서버 안에서만 저장·처리') +
      c(3, 'p3_gate', '학교 구글 계정으로만 접근 가능', '학교 구글 계정으로 로그인해야 접속 가능, 학생 기록은 교사만 열람') +
    '</div>' +
    '<div class="sf-more" data-s="5"><span>녹음은 성적 확정·이의 신청 기간 뒤 일괄 삭제</span><span>저장소 실명 공개는 학생 동의, 아니면 닉네임</span><span>발표 화면의 이름·학번은 흐림</span></div>'; },
    notes: '학생 정보는 세 가지 방법으로 지킵니다.\n첫째, 개인정보 필터링입니다. 점수와 학생 명단은 AI에 보내지 않고, AI에 보내는 글은 이름을 지워 익명으로 바꿉니다.\n둘째, 학생을 알아볼 수 있는 정보는 교내 서버 안에서만 저장하고 처리합니다.\n셋째, 학교 구글 계정으로 로그인해야 들어올 수 있고, 학생 기록은 교사만 봅니다.\n그 밖에 녹음은 성적 확정과 이의 신청 기간 뒤 한꺼번에 지우고, 저장소의 실명 공개는 학생 동의를 받습니다. 도입 전에는 학교 개인정보 담당과 먼저 정하시기를 권합니다.' },

  // ── 운영 ─────────────────────────────────────────────
  { sec: '기술 상세', title: '데이터는 어디로', tech: true, widget: 'dflow', steps: 5, html: function () { var se = (window.DATAFLOW || {}).session || {}; return '' +
    ttl('데이터는 어디로 가나: 실제로 오가는 글', '실제 기록', 'live') +
    '<div class="body nonext" style="flex-direction:column;gap:10px"><div id="dfRoute"></div><div id="dfPane" style="flex:1;display:flex;gap:16px;min-height:0"></div><div id="dfFoot"></div></div>' +
    '<div class="pv-strip"><span><b>점수·학생 명단</b>은 어떤 AI에도 보내지 않는다</span><span><b>녹음</b>은 성적 확정과 이의 신청 기간이 모두 끝난 뒤 교사 앱에서 일괄 삭제</span><span><b>더 조심하려면</b> 로컬 받아 적기 · 초안 끄기 · 비공개 저장소</span></div>'; },
    notes: '화면의 1~4는 한 팀의 첫 인터뷰 때 오간 글입니다. 5~6은 다른 팀의 저장소가 바뀌었을 때 오간 글입니다. 이름과 학번, 팀 이름은 흐리게 표시했습니다.\n교사 앱은 기록과 녹음을 교사 계정의 시트와 드라이브에 둡니다. 서버가 Gemini에 보내는 건 녹음과 받아쓰기 지시입니다. Solar에는 받아 적은 대화와 회차 정보를 보내고, 학생의 강점과 다음 단계에 대한 초안을 받습니다. 점수와 학생 명단은 어떤 AI에도 보내지 않습니다.\n목소리 파일은 성적 확정과 이의 신청 기간까지만 두고, 그 뒤 교사 앱에서 한꺼번에 지웁니다.\n더 조심해야 하는 학교라면 녹음을 교사 컴퓨터에서 받아 적거나, 피드백 초안을 끄거나, 비공개 저장소를 쓸 수 있습니다. 어떤 기능을 쓸지는 도입 전에 학교 개인정보 담당자와 상의해 정하시면 좋겠습니다.' },

  { sec: '기술 상세', title: '시간과 비용', tech: true, html: function () { return '' +
    ttl('시간과 비용', '운영') +
    '<div class="body" style="align-items:center;gap:30px"><div class="col" style="gap:14px">' +
      '<div class="card cost"><b>팀당 3분</b><p>한 반 열두 팀이면 한 차시 정도(교대 30초 포함)</p></div>' +
      '<div class="card cost"><b>저장 약 20초 뒤</b><p>녹음은 드라이브, 받아 적은 글은 시트에 저장</p></div>' +
      '<div class="card cost"><b>저녁에 한 번</b><p>저장소가 바뀐 팀은 댓글 초안 생성, 게시는 교사</p></div>' +
    '</div><div class="col" style="gap:14px" data-s="1">' +
      '<div class="card cost"><b>약 120원</b><p>40분 녹음 한 건을 받아 적는 비용</p></div>' +
      '<div class="card cost"><b>약 1,700원</b><p>한 학기 두 학급 받아 적기 비용(2026년 10월 단가)</p></div>' +
      '<div class="card cost"><b>교사 맥 한 대</b><p>교사의 맥이 매일 팀 저장소 변경 사항 확인</p></div>' +
    '</div></div>'; },
    notes: '시간과 비용입니다. 교실에서는 팀당 3분, 한 반이면 한 차시를 거의 씁니다. 저장을 누르면 약 20초 뒤 녹음과 받아 적은 글이 채워지고, 저녁에는 저장소가 바뀐 팀의 댓글 초안이 생깁니다. 댓글은 제가 확인한 뒤 올립니다.\n받아 적기 비용은 40분 녹음 하나에 약 120원, 한 학기 두 학급에 약 1,700원이었습니다. 2027년부터는 단가가 약 두 배가 됩니다.' },

  // ── 마무리 ───────────────────────────────────────────
  { sec: '강점과 확장', title: '이 평가 시스템의 강점', html: function () {
    var c = function (k, img, h, p, ex) { return '<div class="sg" data-s="' + k + '"><img alt="" src="' + img + '"><h3>' + h + '</h3><p>' + p + '</p><small>' + ex + '</small></div>'; };
    return ttl('이 평가 시스템의 강점') +
    '<div class="sgs three">' +
      c(1, 'assets/art/case/s2_interview1.webp', '학생이 이해한 것을 설명하는 구술평가', 'AI가 코드를 써 줘도 판단의 근거는 학생이 자기 말로 설명, 회차마다 질문과 루브릭은 미리 공개', '첫 구술: 주제를 고른 이유 → ③④ 구술: 고른 모델의 원리') +
      c(2, 'assets/art/case/e1_record.webp', '구술평가를 돕는 다양한 기능 제공', '아이폰 하나로 팀 호출·녹음·꼬리질문·학생 지목·루브릭 채점, 저장하면 받아 적은 글 자동 보관', '저장 약 20초 뒤 녹음은 드라이브에, 받아 적은 글은 시트에') +
      c(3, 'assets/art/case/s4_tinker.webp', '문제해결 과정에 대한 피드백 제공', 'AI 조교가 구술과 팀 저장소를 읽고 강점·다음 단계 가이드 초안 작성, 교사가 확인한 것만 팀 저장소 이슈로 전달', '이슈 #1의 가이드 셋 → 학생은 둘을 받아들이고 하나는 따져 보고 고름') +
    '</div>'; },
    notes: '이 평가 시스템의 강점을 세 가지로 정리합니다.\n첫째, 학생이 이해한 것을 자기 말로 설명하는 구술평가입니다. AI가 코드를 써 줄 수 있어도, 왜 그 주제를 골랐고 왜 그렇게 판단했는지는 학생이 말해야 합니다. 회차마다 질문과 루브릭은 미리 공개합니다.\n둘째, 구술평가를 돕는 기능이 한 앱에 있습니다. 아이폰 하나로 팀을 부르고, 녹음하고, 꼬리질문을 고르고, 답할 학생을 지목하고, 루브릭으로 채점합니다. 저장하면 약 20초 뒤 받아 적은 글이 자동으로 남습니다.\n셋째, 문제해결 과정에 대한 피드백을 줍니다. AI 조교가 구술 내용과 팀 저장소를 읽고 강점과 다음 단계 가이드 초안을 쓰고, 제가 확인한 것만 팀 저장소 이슈로 보냅니다.' },

  { sec: '강점과 확장', title: '데이터와 AI가 평가에 준 도움', html: function () {
    var c = function (k, n, h, p, ex, img) { return '<div class="ev" data-s="' + k + '"><div class="ev-pic"><img alt="" src="assets/art/case/' + img + '.webp"></div><span>' + n + '</span><h3>' + h + '</h3><p>' + p + '</p><small>' + ex + '</small></div>'; };
    return ttl('데이터와 AI가 평가에 준 도움') +
    '<div class="evs three">' +
      c(1, '연결', '문제해결과정의 데이터화', '구술·log·커밋·이슈를 날짜순으로 이어, 학생의 생각이 바뀐 시점과 이유를 확인', '11월 5일 08:43 구술 → 09:02 log → 코드 주석', 'e2_connect') +
      c(2, '개별화', '팀마다 다른 피드백', 'AI 조교가 팀의 데이터와 코드를 직접 열어 보고, 교사 혼자 찾기 어려운 사실을 바탕으로 팀별 가이드 마련', '"바로 합치면 0행" · "온도 −40은 센서 오류값" 같은 팀만의 사실', 'e3_custom') +
      c(3, '세특', '교사 관찰 + AI의 검토', '교사가 직접 관찰한 사실과 AI가 추가로 검토한 참고자료를 바탕으로 세특 근거 마련', '구술과 log에서 학생별 근거를 모음', 'e5_portfolio') +
    '</div>'; },
    notes: '데이터와 AI가 평가에 준 도움을 세 가지로 정리합니다.\n첫째, 문제해결 과정이 데이터가 됩니다. 구술과 log, 커밋, 이슈를 날짜순으로 이으면 학생의 생각이 언제, 왜 바뀌었는지 확인할 수 있습니다. 오늘 보신 소음 장면이 그 예입니다.\n둘째, 팀마다 다른 피드백을 줄 수 있습니다. AI 조교가 팀의 데이터와 코드를 직접 열어 보기 때문에, 교사 혼자서는 찾기 어려운 그 팀만의 사실을 바탕으로 가이드를 마련합니다.\n셋째, 세특 근거는 제가 직접 관찰한 사실과 AI가 추가로 검토한 참고자료를 바탕으로 마련합니다.' },

  { sec: '강점과 확장', title: '다른 교과로', html: function () {
    var card = function (k, img, name, fit, q, rec, ai) {
      return '<div class="sb" data-s="' + k + '"><div class="sb-pic"><img alt="" src="assets/art/' + img + '.webp"></div>' +
        '<div class="sb-name"><b>' + name + '</b><em>' + fit + '</em></div><q>' + q + '</q>' +
        '<dl><dt>기록</dt><dd>' + rec + '</dd><dt>AI 검증</dt><dd>' + ai + '</dd></dl></div>';
    };
    return ttl('다른 교과에서의 적용 가능성') +
    '<div class="sb-band"><div><span>그대로</span><i>구술 앱·서버</i><i>받아 적기·초안</i><i>log 네 줄</i><i>세특 근거 모으기</i></div>' +
      '<div class="ch"><span>교과마다 바꾸는 것</span><i>루브릭 팩(회차·질문)</i><i>실습실 시나리오</i><i>기록 매체</i></div></div>' +
    '<div class="sbs">' +
      card(1, 'fig_sub_info', '정보', '적합도 높음', '이 입력에서 코드가 틀린다는 것을 어떻게 알았습니까?', '깃허브 저장소', '경계값에서 틀리는 AI 코드를 테스트로 확인') +
      card(1, 'fig_sub_sci', '과학', '적합도 높음', '통제한 변인과 그렇지 못한 변인은 무엇입니까?', '실험 노트 · 드라이브 폴더', 'AI가 제안한 실험 절차는 안전 확인 뒤에만 실행') +
      card(2, 'fig_sub_soc', '사회', '중간 이상', '이 주장의 근거와 반대 근거는 무엇입니까?', '구글 문서(버전 기록) · 출처 목록', 'AI가 만든 통계·인용·출처를 원문과 대조') +
      card(2, 'fig_sub_lang', '국어·영어', '중간', '이 문단에서 AI의 제안을 받아들이지 않은 부분은 어디인가요? 그 이유는 무엇인가요?', '구글 문서 버전 기록', 'AI 초안을 학생이 고친 과정 기록') +
    '</div>' +
    '<div class="steps3" data-s="3"><span>도입 순서</span><b>1. 구술 기록</b><i>→</i><b>2. 피드백 전달</b><i>→</i><b>3. 통합 운영</b><small>1단계는 구글 계정, 아이폰, 받아 적기 키만 있으면 된다</small></div>'; },
    notes: '다른 교과에서도 구술을 기록하고 피드백을 전하는 방식은 그대로 쓸 수 있습니다. 구술 앱과 서버, 받아 적기와 초안, log 형식, 세특 근거 모으기는 처음부터 과목과 무관하게 만들었습니다. 교과마다 바꾸는 것은 회차와 질문을 담은 루브릭 팩, 실습실 시나리오, 기록 매체입니다.\n카드 가운데의 파란 글이 그 교과에서 구술 인터뷰로 물을 질문의 예입니다. 정보는 코드가 틀린 것을 어떻게 알았는지, 과학은 통제한 변인과 그렇지 못한 변인을 묻습니다. 사회에서는 AI가 제시한 통계와 출처를 원문과 대조해 보게 합니다. 국어나 영어에서는 학생이 직접 고친 문단을 놓고 이야기할 수 있습니다. AI의 어떤 제안을 받아들이지 않았는지, 왜 자기 표현을 택했는지 들어 보는 겁니다.\n도입은 세 단계로 권합니다. 1단계 구술 기록은 구글 계정과 아이폰, 받아 적기용 키만 있으면 됩니다.' },

  { sec: '마무리', title: '인사', html: function () {
    // 셋째 단계: QR 대신 '2027 두근두근 프로젝트' — 가운데 '데이터가 흐르는 학교'(두근두근 생태계 그림) + COMING SOON, 무대 · 친구들은 두근두근러닝 그림 모음(dugun-assets, CC BY-NC 4.0)
    var F = [['chorong', 112], ['arong', 100], ['banjjak', 122], ['mongsil', 94], ['kokkok', 118], ['risong_pd', 150], ['dugeun', 140], ['doran', 102], ['semsem', 114], ['ttukttak', 98], ['jjaekkak', 118], ['salang', 110]];
    return '' +
    '<div class="bye">' +
      '<div class="bye-stage">' +
        '<div class="bye-c" data-s="1"><div class="bye-say t">내년에도 AI 중점학교는 선생님들의 <b>다양한 연구와 시도</b>를 지원하겠습니다.</div><img alt="" src="assets/art/case/risong.webp"><b>리송 쌤</b></div>' +
        '<div class="bye-c" data-s="2"><div class="bye-say s">관심 있는 선생님들의 <b>많은 참여</b>를 기다릴게요! 두근두근!</div><img alt="" src="assets/art/case/dugeun.webp"><b>두근이</b></div>' +
      '</div>' +
      '<div class="bye-proj" data-s="3">' +
        '<div class="bye-proj-t"><span class="yr">2027</span><h2>두근두근 프로젝트</h2><p>감사합니다</p></div>' +
        '<div class="bye-card"><img alt="데이터가 흐르는 학교 — 두근두근 생태계" src="assets/art/friends/data_school.webp"><span class="soon">COMING SOON</span></div>' +
        '<div class="bye-friends">' + F.map(function (f, i) { return '<img alt="" src="assets/art/friends/' + f[0] + '.webp" style="height:' + f[1] + 'px" data-i="' + i + '">'; }).join('') + '</div>' +
        '<small class="bye-credit">그림 · 음악: 두근두근러닝(greatsong) · CC BY-NC 4.0</small>' +
      '</div>' +
    '</div>'; },
    notes: '마지막 인사는 두근이와 함께 드리겠습니다.\n내년에도 AI 중점학교는 선생님들의 다양한 연구와 시도를 지원하겠습니다. 관심 있는 선생님들의 많은 참여를 기다리겠습니다.\n(→) 2027년, 두근두근 프로젝트로 이어집니다. 감사합니다.' }
  ];
})();
