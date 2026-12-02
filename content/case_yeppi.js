/* 학생 사례 후보: E반 yeppi 팀(김민서 · 윤서희 · 정서진). 주소에 ?case=yeppi 를 붙이면 '학생 사례'(마루 이야기) 장들을 이 9장으로 바꾼다.
   ?short 와 함께 써도 된다(이 9장은 모두 남는다). ?anon 이면 학생 이름 대신 '두근이'.
   근거: 구술 기록 시트(받아 적은 글 · 피드백), 팀 저장소 log · README · 이슈 #2 · #3, 커밋 기록, 수업 사진 두 장(2026-12-02 정리). */
(function () {
  if (!/[?&]case=yeppi\b/.test(location.search)) return;
  var ANON = /[?&]anon/.test(location.search);
  var N = function (name) { return ANON ? '두근이' : name; };
  var ttl = function (t, tag, cls) { return '<div class="ttl"><h2>' + t + '</h2>' + (tag ? '<span class="tag ' + (cls || '') + '">' + tag + '</span>' : '') + '</div>'; };
  var rec = function (kind, src, k, body, attr) { return '<div class="rec ' + kind + '"' + (attr || '') + '><header><b>' + src + '</b>' + (k ? '<span class="k">' + k + '</span>' : '') + '</header><div class="rb">' + body + '</div></div>'; };
  // [역할, 이름, 말] · 역할 t = 선생님
  var oral = function (lines) { return lines.map(function (l) { return '<div class="ln"><span class="who ' + l[0] + '">' + (l[0] === 't' ? '선생님' : N(l[1])) + '</span><span>' + l[2] + '</span></div>'; }).join(''); };
  var pic = function (f, extra) { return '<div class="cs-pic"' + (extra ? ' style="position:relative"' : '') + '><img alt="" src="assets/art/case/' + f + '">' + (extra || '') + '</div>'; };
  var photo = function (src, cap, over) {
    return '<figure style="flex:1;margin:0;display:flex;flex-direction:column;gap:12px;min-width:0">' +
      '<div style="position:relative;flex:1;min-height:0;border-radius:20px;overflow:hidden;background:#1f1d2b;box-shadow:0 10px 30px rgba(0,0,0,.12)">' +
      '<img alt="" src="' + src + '" style="width:100%;height:100%;object-fit:cover;display:block">' + (over || '') + '</div>' +
      '<figcaption style="font-size:22px;line-height:1.45;color:#3b3a46">' + cap + '</figcaption></figure>';
  };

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
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/e2_connect.webp"></div>' +
      '<div class="cs-rec">' +
        rec('log', '팀 저장소 · README.md', '왜 이 주제인가', '<p>각자의 진로(생명과학 · 화학 · 간호 · 춤)를 효과적으로 엮을 수 있는 방법을 고민하며 데이터를 먼저 찾다가 괜찮은 데이터를 발견했고, 그 데이터를 활용할 수 있는 주제로 정했습니다.</p>' +
          '<ul><li>' + N('김민서') + ': <span class="hl">춤을 추는 활동이 수면시간과 수면의 질에 어떤 영향을 미치는지</span> 알고 싶었다.</li><li>' + N('정서진') + ': 학생들이 대부분 활동량도 많고 수면 시간도 중요하다고 생각했기 때문에 둘의 관계를 알고 싶었다.</li></ul>', ' data-s="1"') +
        rec('log', '팀 저장소 · README.md', '데이터', '<p>Kaggle Fitbit 활동 · 수면 기록 · 2016년 4~5월 · <b>활동</b> 33명 864행 · <b>수면</b> 24명 411행</p><p class="dim">입력: 고강도 · 중강도 · 저강도 · 좌식 시간, 걸음 수 → 예측: 다음 날 수면 부족 여부(분류)</p>', ' data-s="2"') +
      '</div></div>'; },
    notes: '세 사람은 진로가 모두 달랐습니다. 생명과학, 간호, 춤. 그래서 데이터를 먼저 찾고, 셋의 관심을 엮을 수 있는 주제를 골랐습니다. 춤을 추는 학생은 춤이 잠에 어떤 영향을 주는지 궁금했다고 적었습니다.\n데이터는 캐글에 공개된 스마트워치 활동 · 수면 기록입니다.' },

  { sec: '학생 사례', title: '첫 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('구술평가로 결과물에 없는 "왜" 묻기', '① 구술 · 10월 21일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/e1_record.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '① 구술 · 받아 적은 글', '', oral([['t', '', '이거 회귀예요, 분류예요, 군집이에요?'], ['s', '학생', '분류로 했습니다.'], ['t', '', '어떤 열이 사용이 되죠? 이 데이터 중에서?'], ['s', '학생', '어…'], ['t', '', '다시 한번 질문할게요. 이 문제를 풀기 위해서 어떤 열이 사용이 돼요?'], ['s', '학생', '<span class="hl">수면 시간이랑 운동 데이터</span>인데 고강도 운동 그거랑 그 움직인 횟수, 스마트 워치 같은 그런 거 이용해 가지고…']])) +
        '<div class="rec issue" data-s="1"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 ① 이후: 강점과 다음 단계 가이드</b><span class="k">같은 날 · 이슈 #2</span></header><div class="rb">' +
          '<p>수면 부족 여부가 예와 아니요로 나뉘므로 분류로 풀겠다고 정했습니다.</p><p><b>다음 단계</b> <code>TotalMinutesAsleep</code>을 히스토그램으로 그려 … 수면 부족 기준을 슬라이더로 바꿔 보며 <span class="hl">팀원과 기준을 정한 뒤 log에 기록</span>해 보세요.</p></div></div>' +
        rec('log', 'log/02.md', '느낀 점', '<ul><li>' + N('김민서') + ': 구술평가 말하기 어려웠다.</li><li>' + N('윤서희') + ': 많이 읽어봤는데 막상 말할 때 떠오르는 내용이 없어서 아쉬웠다.</li></ul>', ' data-s="2"') +
      '</div></div>'; },
    notes: '첫 구술에서 팀은 분류 문제라는 것은 바로 답했지만, 어떤 열을 쓰는지 묻자 말이 막혔습니다. 다시 물어서야 수면 시간과 운동 데이터라고 답했습니다.\n같은 날 팅커비스가 다음 단계 가이드를 쓰고, 제가 확인해 팀 저장소 이슈로 올렸습니다.\nlog에는 "구술평가 말하기 어려웠다"는 솔직한 말이 남았습니다.' },

  { sec: '학생 사례', title: '두 번째 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('패턴이 안 보인다는 결과도 그대로 말하기', '② 구술 · 11월 2일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s7_season.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '② 구술 · 받아 적은 글', '', oral([['s', '학생', '활동량을 고강도, 중강도, 저강도 세 개로 나눠서 했는데 … <span class="hl">활동량에 따른 수면 부족 비율이 일관되게 증가하거나 감소하는 그런 경향을 찾지 못했습니다.</span>'], ['s', '학생', '선형으로만 볼 수 없는 그런 데이터가 아닌가 … 머신러닝으로 여러 가지를 다 고려할 수 있는 걸로'], ['t', '', '만약에 진짜 머신러닝 했는데 크게 의미가 없으면 주제를 바꿀 수도 있고, 아니면 … 머신러닝을 했더니 결과가 나오더라 하면 되게 좋은 결과가 나올 거 같아.']])) +
        rec('log', 'log/06.md · ' + N('정서진'), '느낀 점', '<ul><li>뭔가 <span class="hl">최종 결론이 예측이 되지만…</span> 그래도 머신러닝을 선택하고 코드를 작성한 과정까지 끝내서 뿌듯하다…</li></ul>', ' data-s="1"') +
        '<p class="recnote" data-s="2">그래프에서 관계가 보이지 않아도 데이터를 바꾸지 않고, 예측이 잘 안 된다는 결과까지 확인하기로</p>' +
      '</div></div>'; },
    notes: '두 번째 구술에서 팀은 그래프에서 뚜렷한 패턴을 찾지 못했다고 그대로 말했습니다. 저는 머신러닝을 해 보고도 의미가 없으면 주제를 바꿀 수도 있다고 했습니다.\n팀은 데이터를 바꾸지 않고, 예측이 잘 안 된다는 결과까지 확인해 보기로 했습니다.' },

  { sec: '학생 사례', title: '구술 준비 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('개인 구술 준비, 화이트보드로 정리하기', '③④ 준비 · 11월', 's') +
    '<div style="flex:1;display:flex;gap:28px;min-height:0">' +
      photo('assets/case_yeppi/class.jpg', '③④ 개인 구술평가 준비 시간 · 데이터 과학실') +
      photo('assets/case_yeppi/whiteboard.jpg', '팀 화이트보드: 모델 후보 셋과 랜덤 포레스트 원리 · <span class="hl" data-s="1">"2. 로지스틱 회귀 : 베이스라인"</span>',
        '<div data-s="1" style="position:absolute;left:12.5%;top:32%;width:31%;height:10%;border:5px solid #e0a800;border-radius:14px;box-shadow:0 0 0 9999px rgba(0,0,0,.18)"></div>') +
    '</div>'; },
    notes: '③④회차는 한 사람씩 모델을 설명하는 개인 구술입니다. 수업 시간에 각 팀이 준비했고, 이 팀은 화이트보드에 모델 후보 셋과 랜덤 포레스트의 원리를 정리했습니다.\n(→) 그런데 여기, 로지스틱 회귀를 베이스라인이라고 적었습니다. 이 한 줄이 뒤에서 바뀝니다.' },

  { sec: '학생 사례', title: '자기 말로 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('팀 과제 속 각자의 이해 듣기', '③④ 개인 구술 · 11월 13 · 16일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s9_explain.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '③④ 개인 구술 · 11월 13일', '', oral([['t', '', '베이스라인 모델은 … 거의 찍는 수준의 모델이라고 했잖아요. 근데 로지스틱 회귀를 고른 이유는 뭐예요?'], ['s', '정서진', '그 AUC가 가장 종합적으로 뭔가 평가를 하는 거라고 하길래'], ['t', '', '<span class="hl">하길래가 아니고, 그건 AI가 설명한 거고 ' + (ANON ? '두근이' : '서진이') + '가 이해한 걸 설명해야 돼요.</span>']])) +
        rec('oral', '③④ 개인 구술 · 11월 16일', '', oral([['t', '', '랜덤 포레스트 원리와 하이퍼파라미터 설명해 주세요.'], ['s', '김민서', '랜덤 포레스트란 <span class="hl">여러 개의 결정 트리를 무작위로 만들어 예측을 모은 뒤 결과를 나타내는 것</span>이고요.'], ['s', '김민서', '하이퍼파라미터란 머신 러닝이 학습하기 전 사람이나 튜닝 기구가 미리 정하는 설정값입니다.']]), ' data-s="1"') +
        '<p class="recnote" data-s="2">화이트보드에 정리한 문장을 자기 목소리로 · 베이스라인은 아직 "로지스틱 회귀"</p>' +
      '</div></div>'; },
    notes: '개인 구술에서는 각자 자기 말로 설명해야 합니다. 한 학생이 AUC를 설명하다 "그렇다고 하길래"라고 말해서, 저는 그건 AI가 설명한 것이고 네가 이해한 것을 말해 달라고 했습니다.\n다른 학생은 화이트보드에 정리한 문장 그대로 랜덤 포레스트를 설명했습니다. 하지만 베이스라인은 여전히 로지스틱 회귀였습니다.' },

  { sec: '학생 사례', title: '팅커비스의 조언 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('AI 조교가 던진 세 가지 질문', '팅커비스 이슈 #3 · 11월 25일', 'ai') +
    '<div class="cs two"><div class="cs-pic" style="position:relative"><img alt="" src="assets/art/case/s4_tinker.webp"><img alt="" src="assets/art/fig_ai.webp" class="tk-over"></div>' +
      '<div class="cs-rec">' +
        '<div class="rec issue"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 종합: 강점과 최종 포스터 가이드</b><span class="k">교사 확인 뒤 게시 · 이슈 #3</span></header><div class="rb">' +
          '<div class="ick"><i class="on"></i><div>기준선 대비 균형 정확도 21% 향상이라고 적혀 있지만 기준선 값은 없는데, <b>21%가 어디서 나왔는지</b> 확인할 수 있을까요?<em class="take" data-s="1">→ 기준선과 모델 수치를 나란히</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>아무것도 배우지 않고 찍는 기준이라면 <span class="hl">무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리에 둘까요?</span><em class="take" data-s="1">→ 베이스라인은 다수 클래스, 로지스틱 회귀는 후보로</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>수면 부족 기준이 360분과 420분으로 다른데, <b>0.54는 몇 분 기준에서 나온 값</b>일까요?<em class="take" data-s="1">→ 420분 기준으로 정리</em></div></div>' +
        '</div></div>' +
        rec('issue', '팅커비스) 저장소에서 확인한 점', '같은 날 · 댓글', '<p>인사이트 2는 "VeryActiveMinutes가 360분 이상일 때…"인데, 데이터에서 <span class="hl">최댓값은 210이고 360 이상인 날은 0개</span>입니다. 어떤 값을 가리키는 것일까요?</p><p class="dim">→ 인사이트를 다시 계산해 새로 씀</p>', ' data-s="2"') +
      '</div></div>'; },
    notes: '구술을 모두 마친 뒤 팅커비스가 구술 기록과 저장소를 함께 읽고 질문 세 가지를 썼습니다. 제가 확인해 이슈로 올렸습니다.\n21%는 어디서 나왔나요? 아무것도 배우지 않고 찍는 기준이라면 무엇이 베이스라인인가요? 기준이 360분인가요, 420분인가요?\n같은 날 댓글에서는 README의 인사이트 하나가 데이터에 없는 값이라는 점도 짚었습니다.' },

  { sec: '학생 사례', title: '방향 전환 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('피드백을 보고 기준선부터 다시 세우기', '팀 저장소 · 11월 27일 → 12월 2일', 's') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/s8_models.webp"></div>' +
      '<div class="cs-rec">' +
        rec('log', 'README.md · 11월 25일', '이전', '<ul><li>기준선 대비 <b>균형 정확도 21% 향상</b> <span class="dim">(기준선 값 없음)</span></li><li>인사이트: VeryActiveMinutes가 360분 이상일 때 오분류 21% 증가 <span class="dim">(데이터에 없는 값)</span></li></ul>') +
        rec('log', 'README.md · 12월 2일', '커밋 23개 뒤', '<ul><li>기준선 <b>다수 클래스</b> 정확도 0.544(87건) · 재현율 0 → 랜덤 포레스트 <b>0.619(99건)</b> · 재현율 0.425 · AUC 0.639</li><li>분할을 20번 바꿔 다시 재면 평균 정확도 0.545 ± 0.061 · AUC 0.542</li><li><span class="hl">활동 기록만으로는 예측력이 약했다.</span> 로지스틱 회귀(0.553)가 오히려 약간 높았다.</li></ul>', ' data-s="1"') +
        '<p class="recnote" data-s="2">그럴듯한 숫자 대신, 다시 재서 확인한 숫자로</p>' +
      '</div></div>'; },
    notes: '이슈를 받은 뒤 팀은 사흘 동안 README를 22번, 코드를 한 번 고쳤습니다.\n이전에는 기준선 대비 21% 향상이라는, 근거를 알 수 없는 숫자가 있었습니다. (→) 이제는 다수 클래스를 기준선으로 두고 랜덤 포레스트와 나란히 놓았습니다. 분할을 20번 바꿔 다시 재 보니 활동 기록만으로는 예측력이 약하다는 결론이 나왔고, 그것을 그대로 적었습니다.' },

  { sec: '학생 사례', title: '마지막 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('결과물보다 과정을 말하는 마지막 구술', '최종 문답 · 12월 2일', 't') +
    '<div class="cs"><div class="cs-pic"><img alt="" src="assets/art/case/e5_portfolio.webp"></div>' +
      '<div class="cs-rec">' +
        rec('oral', '최종 문답 · 받아 적은 글', '', oral([['s', '학생', '선생님 그 이슈 … 봤을 때, <span class="hl">베이스라인이라는 개념 자체에 더 가까운 게 다수 클래스고, 로지스틱 회귀는 후보 머신러닝 중에 하나가 더 맞다</span>고 생각해서 … 코드랑 이 내용을 싹 바꿨습니다.'], ['s', '학생', '처음에는 베이스라인이라는 걸 잘 몰라 가지고 그냥 비교군이라고만 생각을 했었어서…']])) +
        rec('oral', '이어서', '', oral([['s', '학생', '활동 패턴만이 아니라 스트레스나 생활 습관 같은 여러 복합적인 요인들 때문에 <span class="hl">정확하게 예측하기에는 어렵다고 결론</span>을 내렸고, 그런 요인들을 변수로 추가해 정확도를 높이는 게 좋을 것 같다고 생각했습니다.'], ['t', '', '피드백도 두 가지나 봐서 … 매우 좋은 발표였습니다.']]), ' data-s="1"') +
        '<p class="recnote" data-s="2">① "어떤 열이요?…" → 마지막 구술 "왜 바꿨는지"를 자기 말로</p>' +
      '</div></div>'; },
    notes: '오늘 마지막 구술에서 학생은 이슈의 질문을 보고 베이스라인을 다수 클래스로 바꾸고, 로지스틱 회귀는 후보 모델로 옮겼다고 설명했습니다. 처음에는 베이스라인을 그냥 비교군이라고만 생각했다고도 말했습니다.\n결론도 솔직했습니다. 활동 패턴만으로는 정확히 예측하기 어렵고, 스트레스나 생활 습관 같은 변수가 필요하다고 했습니다.\n첫 구술에서 어떤 열을 쓰는지 말하지 못하던 팀이, 마지막에는 무엇을 왜 바꿨는지를 자기 말로 설명했습니다.' }
  ];

  var S = window.SLIDES || [], first = -1, rest = [];
  S.forEach(function (s, i) { if (s.sec === '학생 사례') { if (first < 0) first = rest.length; } else rest.push(s); });
  if (first < 0) first = rest.length;
  window.SLIDES = rest.slice(0, first).concat(CASE, rest.slice(first));
})();
