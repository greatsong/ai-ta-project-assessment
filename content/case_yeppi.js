/* 학생 사례 후보: E반 yeppi 팀(김민서 · 윤서희 · 정서진). 주소에 ?case=yeppi 를 붙이면 '학생 사례'(마루 이야기) 장들을 이 9장으로 바꾼다.
   ?short 와 함께 써도 된다(이 9장은 모두 남는다). ?anon 이면 학생 이름 대신 '두근이'.
   근거: 구술 기록 시트(받아 적은 글 · 피드백), 팀 저장소 log · README · 이슈 #2 · #3, 커밋 기록, 팀 화이트보드, 구술평가 장면 사진(2026-12-02 정리).
   이 사례의 장은 그림을 절반 폭으로 줄이고, 오른쪽에 '상황 → 학생 말 → 받은 피드백 → 그래서'를 큰 글씨로 둔다(.yp). */
(function () {
  if (!/[?&]case=yeppi\b/.test(location.search)) return;
  var ANON = /[?&]anon/.test(location.search);
  var N = function (name) { return ANON ? '두근이' : name; };

  var css = document.createElement('style');
  css.textContent = [
    '.cs.yp{gap:40px}',
    '.cs.yp .cs-pic{flex:0 0 400px}',
    '.cs.yp .cs-pic img{object-fit:cover;object-position:center}',
    '.cs.yp .cs-pic .cap{margin:0;font-size:19px;line-height:1.45;color:var(--muted);font-weight:600}',
    '.cs.yp .cs-rec{gap:12px}',
    '.yp .ctx{margin:0;font-size:25px;line-height:1.42;font-weight:600;color:var(--ink);padding:4px 0 4px 18px;border-left:6px solid #c9c2f0}',
    '.yp .ctx b{color:var(--teacher)}',
    '.yp .rec{font-size:23.5px;line-height:1.45;flex-shrink:0}',
    '.yp .rec>header{font-size:17px;padding:6px 16px}',
    '.yp .rec>header .k{font-size:15px}',
    '.yp .rec .rb{padding:10px 18px 11px}',
    '.yp .rec.oral .ln{gap:14px;margin:0 0 6px}',
    '.yp .rec.oral .who{font-size:17px;padding:3px 10px;margin-top:4px}',
    '.yp .rec.log .rb{font-size:23px}',
    '.yp .rec.log .rb li{padding-left:20px;margin:0 0 6px}',
    '.yp .rec.issue .ick{gap:12px;margin:0 0 12px}',
    '.yp .rec.issue .ick i{flex:0 0 22px;height:22px;margin-top:6px}',
    '.yp .rec.issue .ick i.on::after{left:5px;top:1px;width:6px;height:12px}',
    '.yp .rec.issue .ick em{font-size:21px;margin-top:4px}',
    '.yp .fb{display:flex;align-items:stretch;gap:12px;font-size:22.5px;line-height:1.4;flex-shrink:0}',
    '.yp .fb>div{flex:1;border-radius:14px;padding:9px 18px 10px}',
    '.yp .fb>div b{display:block;font-size:16px;font-weight:800;margin-bottom:3px;letter-spacing:.02em}',
    '.yp .fb .f{background:#fff3ec;border:1px solid #ffd9c7}.yp .fb .f b{color:var(--ai)}',
    '.yp .fb .g{background:#eef8e6;border:1px solid #cfe9bc}.yp .fb .g b{color:#3d7a1c}',
    '.yp .fb>i{align-self:center;font-style:normal;font-size:34px;font-weight:800;color:#b9b4cc}',
    '.wbx{flex:1;min-height:0;display:flex;gap:36px}',
    '.wbx .full{flex:1.55;min-width:0;display:flex;align-items:center}',
    '.wbx .wbi{position:relative;width:100%;border-radius:20px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.12)}',
    '.wbx .wbi img{width:100%;height:auto;display:block}',
    '.wbx .full .mark{position:absolute;left:13%;top:31.5%;width:31.5%;height:11%;border:6px solid #e0a800;border-radius:14px;box-shadow:0 0 0 9999px rgba(0,0,0,.2)}',
    '.wbx .side{flex:1;min-width:0;display:flex;flex-direction:column;gap:22px;justify-content:center}',
    '.wbx .zoom{background:#fff;border:1px solid #e3dfd5;border-radius:18px;overflow:hidden;box-shadow:0 6px 18px rgba(31,29,43,.08)}',
    '.wbx .zoom img{display:block;width:100%}',
    '.wbx .zoom p{margin:0;padding:12px 18px 14px;font-size:22.5px;line-height:1.45;color:var(--ink)}',
    '.wbx .zoom p em{font-style:normal;font-weight:800;color:var(--teacher)}'
  ].join('\n');
  document.head.appendChild(css);

  var ttl = function (t, tag, cls) { return '<div class="ttl"><h2>' + t + '</h2>' + (tag ? '<span class="tag ' + (cls || '') + '">' + tag + '</span>' : '') + '</div>'; };
  var rec = function (kind, src, k, body, attr) { return '<div class="rec ' + kind + '"' + (attr || '') + '><header><b>' + src + '</b>' + (k ? '<span class="k">' + k + '</span>' : '') + '</header><div class="rb">' + body + '</div></div>'; };
  // [역할, 이름, 말] · 역할 t = 선생님
  var oral = function (lines) { return lines.map(function (l) { return '<div class="ln"><span class="who ' + l[0] + '">' + (l[0] === 't' ? '선생님' : N(l[1])) + '</span><span>' + l[2] + '</span></div>'; }).join(''); };
  var pic = function (src, cap) { return '<div class="cs-pic"><img alt="" src="' + src + '">' + (cap ? '<p class="cap">' + cap + '</p>' : '') + '</div>'; };
  var art = function (f) { return 'assets/art/case/' + f; };
  var ctx = function (t, attr) { return '<p class="ctx"' + (attr || '') + '>' + t + '</p>'; };
  // 받은 피드백 → 그래서
  var fb = function (la, a, lb, b, attr) { return '<div class="fb"' + (attr || '') + '><div class="f"><b>' + la + '</b>' + a + '</div><i>→</i><div class="g"><b>' + lb + '</b>' + b + '</div></div>'; };

  var CASE = [
  { sec: '학생 사례', title: '오늘의 주인공 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('오늘의 주인공', 'E반 · yeppi 팀') +
    '<div class="cast">' +
      '<div class="m"><img alt="" src="assets/art/case/dugeun.webp"><b>두근이</b><span>' + (ANON ? 'yeppi 팀 역' : '김민서 · 윤서희 · 정서진 역') + '</span><p>2학년, 진로가 서로 다른 세 사람</p></div>' +
      '<div class="t" data-s="1"><img alt="" src="assets/art/case/chorong.webp"><b>초롱 쌤</b><span>선생님 역</span><p>구술 인터뷰 진행과 평가</p></div>' +
      '<div class="a" data-s="2"><img alt="" src="assets/art/fig_ai.webp"><b>팅커비스</b><span>AI 조교</span><p>인터뷰 받아 적기, 교사가 확인한 조언을 깃허브 이슈로 전달</p></div>' +
    '</div>' +
    '<div class="cq" data-s="3">하루의 활동 패턴만으로 다음 날 수면 부족 여부를 정말 예측할 수 있는가?<small>팀 등록 때 적은 질문 · 10월 19일</small></div>'; },
    notes: '이번에는 세 학생이 함께한 팀의 6주를 따라가 보겠습니다. 실제 학생들의 이야기를 두근이가 대신 연기합니다. 그림은 상상이고, 화면 오른쪽의 글은 모두 실제 기록입니다.\n팀의 질문은 하루의 활동 패턴만으로 다음 날 수면 부족을 예측할 수 있느냐였습니다.' },

  { sec: '학생 사례', title: '고민 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('하루 활동 패턴만으로 다음 날 수면 부족을 예측할 수 있는가', '고민 · 10월', 's') +
    '<div class="cs yp">' + pic(art('e2_connect.webp')) +
      '<div class="cs-rec">' +
        ctx('진로가 서로 다른 세 사람(생명과학 · 화학 · 간호 · 춤)이 <b>데이터를 먼저 찾고</b>, 셋의 관심을 엮을 수 있는 질문을 골랐습니다.') +
        rec('log', '팀 저장소 · README.md', '왜 이 주제인가', '<ul><li>' + N('김민서') + ': <span class="hl">춤을 추는 활동이 수면시간과 수면의 질에 어떤 영향을 미치는지</span> 알고 싶었다.</li><li>' + N('정서진') + ': 학생들이 대부분 활동량도 많고 수면 시간도 중요하다고 생각했기 때문에 둘의 관계를 알고 싶었다.</li></ul>', ' data-s="1"') +
        rec('log', '팀 저장소 · README.md', '데이터', '<p>Kaggle Fitbit 활동 · 수면 기록(2016년) · <b>활동</b> 33명 864행 · <b>수면</b> 24명 411행</p><p class="dim">입력: 고강도 · 중강도 · 저강도 · 좌식 시간, 걸음 수 → 예측: 다음 날 수면 부족 여부(분류)</p>', ' data-s="2"') +
      '</div></div>'; },
    notes: '세 사람은 진로가 모두 달랐습니다. 생명과학, 간호, 춤. 그래서 데이터를 먼저 찾고, 셋의 관심을 엮을 수 있는 주제를 골랐습니다. 춤을 추는 학생은 춤이 잠에 어떤 영향을 주는지 궁금했다고 적었습니다.\n데이터는 캐글에 공개된 스마트워치 활동 · 수면 기록입니다.' },

  { sec: '학생 사례', title: '첫 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('구술평가로 결과물에 없는 "왜" 묻기', '① 팀 구술 · 10월 21일', 't') +
    '<div class="cs yp">' + pic(art('e1_record.webp')) +
      '<div class="cs-rec">' +
        ctx('첫 구술은 세 사람이 함께 답하는 팀 구술입니다. 분류 문제라는 것은 바로 답했지만, <b>어떤 열로 예측하는지</b>는 README에 적어 두고도 말하지 못했습니다.') +
        rec('oral', '① 팀 구술 · 받아 적은 글', '', oral([['t', '', '어떤 열이 사용이 되죠? 이 데이터 중에서? … 여기 써 있네요, 지금.'], ['s', '학생', '어…'], ['t', '', '다시 한번 질문할게요. 이 문제를 풀기 위해서 어떤 열이 사용이 돼요?'], ['s', '학생', '<span class="hl">수면 시간이랑 그 운동 데이터</span>인데 고강도 운동 그거랑 그 움직인 횟수…']])) +
        fb('받은 피드백 · 이슈 #2 (같은 날)', '수면 시간을 히스토그램으로 그려 보고, 수면 부족 기준을 팀원과 정해 log에 기록해 보세요.', '그래서', '데이터를 직접 그려 보기 시작 · 두 번째 구술은 팀이 그린 그래프로 답함', ' data-s="1"') +
        rec('log', 'log/02.md', '느낀 점', '<ul><li>' + N('김민서') + ': 구술평가 말하기 어려웠다.</li><li>' + N('윤서희') + ': 많이 읽어봤는데 막상 말할 때 떠오르는 내용이 없어서 아쉬웠다.</li></ul>', ' data-s="2"') +
      '</div></div>'; },
    notes: '첫 구술은 팀 전체가 함께 답합니다. 분류 문제라는 것은 바로 답했지만, 어떤 열을 쓰는지 묻자 말이 막혔습니다. README에 써 두었는데도요. 다시 물어서야 수면 시간과 운동 데이터라고 답했습니다.\n(→) 같은 날 팅커비스가 다음 단계 가이드를 쓰고, 제가 확인해 팀 저장소 이슈로 올렸습니다. 수면 시간을 직접 그려 보고 기준을 정하라는 내용입니다. 두 번째 구술에서 팀은 직접 그린 그래프를 띄워 놓고 답했습니다.\n(→) log에는 "구술평가 말하기 어려웠다"는 솔직한 말이 남았습니다.' },

  { sec: '학생 사례', title: '두 번째 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('패턴이 안 보인다는 결과도 그대로 말하기', '② 팀 구술 · 11월 2일', 't') +
    '<div class="cs yp">' + pic(art('s7_season.webp')) +
      '<div class="cs-rec">' +
        ctx('첫 피드백대로 활동량과 수면 부족을 그래프로 그려 본 뒤의 두 번째 구술입니다. <b>기대했던 관계가 그래프에 나타나지 않았습니다.</b>') +
        rec('oral', '② 팀 구술 · 받아 적은 글', '', oral([['t', '', '또 다른 그래프에서 좀 의미 있게 발견된 패턴 있었나요? … 아예 못 찾았어요?'], ['s', '학생', '활동량을 고강도, 중강도, 저강도 세 개로 나눠서 했는데 … <span class="hl">활동량에 따른 수면 부족 비율이 일관되게 증가하거나 감소하는 그런 경향을 찾지 못했습니다.</span>'], ['s', '학생', '선형으로만 볼 수 없는 그런 데이터가 아닌가 … 그래서 머신 러닝으로 분석을 할 때 여러 가지를 다 고려할 수 있는 그런 걸로']])) +
        fb('받은 피드백 · 구술 중 선생님', '머신 러닝을 했는데 크게 의미가 없으면 주제를 바꿀 수도 있고, 눈에 안 보이던 게 머신 러닝으로 나오면 그것도 좋은 결과', '그래서', '주제를 바꾸지 않고, 예측이 되는지 머신 러닝으로 끝까지 확인하기로', ' data-s="1"') +
        rec('log', 'log/06.md · ' + N('정서진'), '느낀 점', '<ul><li>뭔가 <span class="hl">최종 결론이 예측이 되지만…</span> 그래도 머신러닝을 선택하고 코드를 작성한 과정까지 끝내서 뿌듯하다…</li></ul>', ' data-s="2"') +
      '</div></div>'; },
    notes: '두 번째 구술에서 팀은 그래프에서 뚜렷한 패턴을 찾지 못했다고 그대로 말했습니다. 선형으로만 볼 수 없는 데이터일 수 있으니 머신러닝으로 여러 요인을 함께 보겠다고 했습니다.\n(→) 저는 머신러닝을 해 보고도 의미가 없으면 주제를 바꿀 수도 있고, 눈에 안 보이던 것이 나오면 그것도 좋은 결과라고 했습니다. 팀은 주제를 바꾸지 않고 끝까지 확인해 보기로 했습니다.\n(→) 한 학생은 결론이 예측되지만, 그래도 과정을 끝까지 해서 뿌듯하다고 적었습니다.' },

  { sec: '학생 사례', title: '구술 준비 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('개인 구술 준비, 화이트보드로 정리하기', '③④ 개인 구술 준비 · 11월', 's') +
    '<div class="wbx">' +
      '<div class="full"><div class="wbi"><img alt="yeppi 팀 화이트보드" src="assets/case_yeppi/whiteboard.jpg"><div class="mark" data-s="1"></div></div></div>' +
      '<div class="side">' +
        '<div class="zoom" data-s="1"><img alt="" src="assets/case_yeppi/wb_base.jpg"><p>모델 후보 셋 가운데 로지스틱 회귀를 <em>"베이스라인"</em>이라고 적었습니다. → 이 한 줄이 뒤에서 바뀝니다.</p></div>' +
        '<div class="zoom" data-s="2"><img alt="" src="assets/case_yeppi/wb_rf.jpg"><p>랜덤 포레스트 원리와 하이퍼파라미터의 뜻을 팀이 함께 정리했습니다. → 개인 구술에서 <em>' + N('김민서') + '</em> 학생이 이 문장으로 설명합니다.</p></div>' +
      '</div>' +
    '</div>'; },
    notes: '③④회차는 한 사람씩 모델을 설명하는 개인 구술입니다. 팀은 구술에 들고 올 화이트보드에 질문, 모델 후보 셋, 랜덤 포레스트의 원리를 정리했습니다.\n(→) 그런데 여기, 로지스틱 회귀를 베이스라인이라고 적었습니다. 이 한 줄이 뒤에서 바뀝니다.\n(→) 오른쪽 위 문장은 개인 구술에서 한 학생이 그대로 말하게 됩니다.' },

  { sec: '학생 사례', title: '자기 말로 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('팀 과제 속 각자의 이해 듣기', '③④ 개인 구술 · 11월 13 · 16일', 't') +
    '<div class="cs yp">' + pic('assets/case_yeppi/oral_scene.jpg', '개인 구술평가 장면(다른 팀) · 학생은 화이트보드로 설명하고, 교사는 녹음하며 되묻습니다') +
      '<div class="cs-rec">' +
        ctx('③④는 한 사람씩 답하는 개인 구술입니다. 세 사람 모두 베이스라인을 "로지스틱 회귀"라고 답했지만, <b>왜 그렇게 정했는지는 설명하지 못했습니다.</b>') +
        rec('oral', '개인 구술 · 11월 13일 · ' + N('정서진'), '', oral([['t', '', '베이스라인 모델은 … 거의 찍는 수준의 모델이라고 했잖아요. 근데 로지스틱 회귀를 고른 이유는 뭐예요?'], ['s', '정서진', '… 그 AUC가 가장 종합적으로 뭔가 평가를 하는 거라고 하길래'], ['t', '', '<span class="hl">하길래가 아니고, 그건 AI가 설명한 거고 ' + (ANON ? '두근이' : '서진이') + '가 이해한 걸 설명해야 돼요.</span>']])) +
        rec('oral', '개인 구술 · 11월 16일 · ' + N('김민서'), '', oral([['t', '', '왜 베이스라인을 로지스틱 회귀로 했죠?'], ['s', '김민서', '분류 문제이니까 … 가장 적합하다고 생각한 게 로지스틱 회귀라서 선택했습니다.'], ['t', '', '<span class="hl">일단 베이스라인의 설명은 좀 잘못되긴 했는데.</span>'], ['s', '김민서', '<span class="dim">(모델 원리를 묻자)</span> 랜덤 포레스트란 여러 개의 결정 트리를 무작위로 만들어 예측을 모은 뒤 결과를 나타내는 것이고요.']]), ' data-s="1"') +
        fb('구술 중 바로 짚은 것', '"AI가 설명한 것" 말고 자기 이해로', '남은 숙제', '베이스라인은 무엇이어야 할까?', ' data-s="2"') +
      '</div></div>'; },
    notes: '개인 구술에서는 팀 과제라도 각자 자기 말로 설명해야 합니다. 세 사람 모두 베이스라인을 로지스틱 회귀라고 답했습니다.\n한 학생은 이유를 묻자 "AUC가 가장 종합적이라고 하길래"라고 답했고, 저는 그건 AI가 설명한 것이니 네가 이해한 것을 말해 달라고 했습니다.\n(→) 다른 학생도 베이스라인 설명은 맞지 않았습니다. 대신 랜덤 포레스트 원리는 화이트보드에 정리한 문장 그대로 설명했습니다.\n(→) 베이스라인이 무엇이어야 하는지가 남은 숙제였습니다.' },

  { sec: '학생 사례', title: '팅커비스의 조언 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('AI 조교가 던진 세 가지 질문', '팅커비스 이슈 #3 · 11월 25일', 'ai') +
    '<div class="cs yp">' + pic(art('s4_tinker.webp')) +
      '<div class="cs-rec">' +
        ctx('개인 구술 기록과 팀 저장소를 <b>팅커비스가 함께 읽고 질문을 만들고</b>, 선생님이 확인해 이슈로 올렸습니다. 답은 주지 않고 질문만 던집니다.') +
        '<div class="rec issue"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 종합: 강점과 최종 포스터 가이드</b><span class="k">교사 확인 뒤 게시 · 이슈 #3</span></header><div class="rb">' +
          '<div class="ick"><i class="on"></i><div>기준선 대비 균형 정확도 21% 향상이라고 적혀 있지만 기준선 값은 없는데, <b>21%가 어디서 나왔는지</b> 확인할 수 있을까요?<em class="take" data-s="1">→ 팀: 기준선과 모델 수치를 나란히 적음</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>아무것도 배우지 않고 찍는 기준이라면 <span class="hl">무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리에 둘까요?</span><em class="take" data-s="1">→ 팀: 베이스라인은 다수 클래스, 로지스틱 회귀는 후보 모델로</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>수면 부족 기준이 360분과 420분으로 다른데, <b>0.54는 몇 분 기준에서 나온 값</b>일까요?<em class="take" data-s="1">→ 팀: 420분 기준으로 정리</em></div></div>' +
        '</div></div>' +
        rec('issue', '팅커비스) 저장소에서 확인한 점', '같은 날 · 댓글', '<p>인사이트 2는 "VeryActiveMinutes가 360분 이상일 때…"인데, 데이터에서 <span class="hl">최댓값은 210이고 360 이상인 날은 0개</span>입니다. 어떤 값을 가리키는 것일까요? <span class="dim">→ 팀: 인사이트를 다시 계산해 새로 씀</span></p>', ' data-s="2"') +
      '</div></div>'; },
    notes: '구술을 모두 마친 뒤 팅커비스가 구술 기록과 저장소를 함께 읽고 질문 세 가지를 썼습니다. 제가 확인해 이슈로 올렸습니다. 답은 주지 않고 질문만 던집니다.\n21%는 어디서 나왔나요? 아무것도 배우지 않고 찍는 기준이라면 무엇이 베이스라인인가요? 기준이 360분인가요, 420분인가요?\n(→) 초록 글씨가 팀이 실제로 바꾼 것입니다.\n(→) 같은 날 댓글에서는 README의 인사이트 하나가 데이터에 없는 값이라는 점도 짚었습니다.' },

  { sec: '학생 사례', title: '방향 전환 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('피드백을 보고 기준선부터 다시 세우기', '팀 저장소 · 11월 27일 → 12월 2일', 's') +
    '<div class="cs yp">' + pic(art('s8_models.webp')) +
      '<div class="cs-rec">' +
        ctx('이슈를 받은 뒤 사흘 동안 README를 22번, 코드를 한 번 고쳤습니다. <b>모델이 아니라, 모델을 견줄 기준부터</b> 다시 세웠습니다.') +
        rec('log', 'README.md · 11월 25일', '이전', '<ul><li>기준선 대비 <b>균형 정확도 21% 향상</b> <span class="dim">(기준선 값 없음)</span></li><li>인사이트: VeryActiveMinutes가 360분 이상일 때 오분류 21% 증가 <span class="dim">(데이터에 없는 값)</span></li></ul>') +
        rec('log', 'README.md · 12월 2일', '커밋 23개 뒤', '<ul><li>기준선 <b>다수 클래스</b> 정확도 0.544 · 재현율 0 → 랜덤 포레스트 <b>0.619</b> · 재현율 0.425 · AUC 0.639</li><li>분할을 20번 바꿔 다시 재면 평균 정확도 0.545 ± 0.061 · AUC 0.542</li><li><span class="hl">활동 기록만으로는 예측력이 약했다.</span> 로지스틱 회귀(0.553)가 오히려 약간 높았다.</li></ul>', ' data-s="1"') +
        fb('이슈의 질문', '21%는 어디서? 베이스라인은 무엇?', '그래서', '그럴듯한 숫자 대신, 기준을 세우고 다시 재서 확인한 숫자로', ' data-s="2"') +
      '</div></div>'; },
    notes: '이슈를 받은 뒤 팀은 사흘 동안 README를 22번, 코드를 한 번 고쳤습니다.\n이전에는 기준선 대비 21% 향상이라는, 근거를 알 수 없는 숫자가 있었습니다. (→) 이제는 다수 클래스를 기준선으로 두고 랜덤 포레스트와 나란히 놓았습니다. 분할을 20번 바꿔 다시 재 보니 활동 기록만으로는 예측력이 약하다는 결론이 나왔고, 그것을 그대로 적었습니다.' },

  { sec: '학생 사례', title: '마지막 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('무엇을 왜 바꿨는지 말하는 마지막 구술', '최종 구술 · 12월 2일', 't') +
    '<div class="cs yp">' + pic(art('e5_portfolio.webp')) +
      '<div class="cs-rec">' +
        ctx('마지막 구술에서 학생이 <b>이슈 #3 화면을 직접 띄워 놓고</b>, 베이스라인을 왜 바꿨는지 설명했습니다.') +
        rec('oral', '최종 구술 · 받아 적은 글', '', oral([['s', '학생', '원래 저희가 선택했던 게 로지스틱 회귀였는데 … 이슈 두 번째 보면은 "무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리를 줄까요"라는 게 있는데…'], ['t', '', '처음에 그거를 베이스라인으로 한 이유는 뭐예요?'], ['s', '학생', '<span class="hl">베이스라인이라는 걸 잘 몰라 가지고 그냥 비교군이라고만 생각을 했었어서</span> … 이 피드백을 보고 알아보면서 베이스라인에 조금 더 개념 자체에 가까운 게 그냥 가장 많이 나온 걸 선택하는 다수 클래스라고 생각을 해서 저걸로 코드랑 이 내용을 싹 바꿨습니다.']])) +
        rec('oral', '이어서', '', oral([['s', '학생', '활동 패턴만이 아니라 스트레스나 생활 습관 같은 여러 복합적인 요인들 때문에 <span class="hl">정확하게 예측하기에는 어렵다고 결론</span>을 내렸고…'], ['t', '', '피드백도 두 가지나 봐서 … 매우 좋은 발표였습니다.']]), ' data-s="1"') +
        fb('10월 첫 구술', '"어떤 열이 사용돼요?"에 답하지 못함', '12월 마지막 구술', '무엇을 왜 바꿨는지 자기 말로 설명', ' data-s="2"') +
      '</div></div>'; },
    notes: '오늘 마지막 구술에서 학생은 이슈 화면을 직접 띄워 놓고, 베이스라인을 다수 클래스로 바꾸고 로지스틱 회귀는 후보 모델로 옮겼다고 설명했습니다. 처음에는 베이스라인을 그냥 비교군이라고만 생각했다고도 말했습니다.\n(→) 결론도 솔직했습니다. 활동 패턴만으로는 정확히 예측하기 어렵고, 스트레스나 생활 습관 같은 변수가 필요하다고 했습니다.\n(→) 첫 구술에서 어떤 열을 쓰는지 말하지 못하던 팀이, 마지막에는 무엇을 왜 바꿨는지를 자기 말로 설명했습니다.' }
  ];

  var S = window.SLIDES || [], first = -1, rest = [];
  S.forEach(function (s, i) { if (s.sec === '학생 사례') { if (first < 0) first = rest.length; } else rest.push(s); });
  if (first < 0) first = rest.length;
  window.SLIDES = rest.slice(0, first).concat(CASE, rest.slice(first));
})();
