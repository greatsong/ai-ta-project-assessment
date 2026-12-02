/* 학생 사례 후보: E반 yeppi 팀(김민서 · 윤서희 · 정서진). 주소에 ?case=yeppi 를 붙이면 '학생 사례'(마루 이야기) 장들을 이 9장으로 바꾼다.
   ?short 와 함께 써도 된다(이 9장은 모두 남는다). ?anon 이면 학생 이름 대신 '두근이'.
   근거: 구술 기록 시트(받아 적은 글 · 피드백), 구술 녹음, 팀 저장소 log · README · 이슈 #2 · #3, 커밋 기록, 팀 화이트보드(2026-12-02 정리).
   구술 장: 학생 말은 큰 따옴표로 크게. 인용을 누르면 전체 화면에서 그 대목의 녹음이 글과 맞춰 재생된다.
   녹음 클립은 인용한 대목만 잘라 이어 붙인 것(assets/case_yeppi/audio). 줄 시각은 클립 안의 초. */
(function () {
  if (!/[?&]case=yeppi\b/.test(location.search)) return;
  var ANON = /[?&]anon/.test(location.search);
  var N = function (name) { return ANON ? '두근이' : name; };
  var stage = document.getElementById('stage');

  // [역할 t·s, 이름, 말, 시작 초] · 만든 곳: scratchpad aud_scripts/clips.py
  var CLIPS = {"c1":{"dur":42.65,"lines":[["t","","그럼 이거 회귀예요, 분류예요, 군집이에요?",0.01],["s","학생","분류로 했습니다.",2.59],["t","","네, 그렇게 볼 수 있을 것 같아요. 네, 잘했고요.",3.53],["t","","어떤 열이 사용이 되죠? 이 데이터 중에서?",6.97],["s","학생","어…",11.43],["t","","여기 써 있네요, 지금.",14.08],["s","학생","네. … 어…",15.23],["t","","다시 한번 질문할게요. 이 문제를 풀기 위해서 어떤 열이 사용이 돼요?",19.98],["s","학생","수면 시간이랑 그 운동 데이터인데, 고강도 운동 그거랑 그 움직인 횟수, 스마트 워치 같은 그런 거 이용해 가지고…",26.69]]},"c2":{"dur":60.3,"lines":[["t","","또 다른 그래프에서 좀 의미 있게 발견된 패턴 있었나요?",0.05],["s","학생","이 활동량을 고강도 활동이랑 중강도 활동, 그리고 저강도 활동 이렇게 세 개로 범주화해서 했는데요.",4.78],["s","학생","근데 … 활동량에 따른 수면 부족 비율이 일관되게 증가하거나 감소하는 그런 경향을 찾지 못했습니다.",14.34],["s","학생","사실은 선형으로만 볼 수 없는 그런 데이터가 아닌가라는 … 생각을 해 봤고,",27.95],["s","학생","그래서 이제 그 머신 러닝으로 분석을 할 때 좀 여러 가지를 다 고려할 수 있는 그런 걸로…",37.03],["t","","만약에 진짜 머신 러닝 했는데 크게 의미가 없으면 약간 주제를 바꿀 수도 있고,",45.79],["t","","아니면 우리 눈에는 아무것도 안 보였는데 머신 러닝을 했더니 결과가 뭔가 나오더라, 하면 되게 좋은 결과가 나올 것 같아요.",50.77]]},"sj":{"dur":45.85,"lines":[["t","","아까 AUC를 왜 중요하다고 생각했어요? 다른 지표도 있는데.",0],["s","정서진","AUC가 이게 약간 가장 종합적인 것 같다고 생각을 했고…",4.29],["s","정서진","너무… 아, 말을 말로 뭐 설명을 못 하겠어.",14.14],["s","정서진","그 AUC가 가장 종합적으로 뭔가 평가를 하는 거라고 하길래",19.22],["t","","지금 여기서는 하길래가 아니고, 그건 AI가 설명한 거고 서진이가 이해한 걸 설명해야 돼요.",26.64],["t","","‘이런 이유 때문에 AUC는 이런 거를 하는 평가지표이기 때문에, 저희 문제에서는 AUC를 선택하는 게 좋다고 판단했습니다’ 라고 하면 돼요. 알았죠?",33.48]]},"ms":{"dur":19.15,"lines":[["t","","왜 베이스라인을 로지스틱 회귀로 했죠?",0],["s","김민서","분류 문제이니까 수치상으로 따졌을 때나 회귀로 따졌을 때 가장 적합하다고 생각한 게 로지스틱 회귀라서 선택했습니다.",3.73],["t","","네, 일단 알겠고요. 베이스라인의 설명은 좀 잘못되긴 했는데…",14.83]]},"wb":{"dur":19.3,"lines":[["t","","랜덤 포레스트 원리와 하이퍼파라미터 설명해 주세요.",0],["s","김민서","랜덤 포레스트란 여러 개의 결정 트리를 무작위로 만들어 예측을 모은 뒤 결과를 나타내는 것이고요.",5.53],["s","김민서","하이퍼파라미터란 머신 러닝이 학습하기 전 사람이나 튜닝 기구가 미리 정하는 설정값입니다.",12.45]]},"fa":{"dur":40.35,"lines":[["s","학생","원래는 여기서 피드백 반영한 게 있다면, 원래 저희가 선택했던 게 로지스틱 회귀였는데, 선생님 그 이슈에 나온 그걸 봤을 때",0],["s","학생","여기 두 번째 보면은 ‘무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리를 둘까요?’라는 게 있는데",14.23],["s","학생","저희도 생각을 해 봤을 때 솔직히 베이스라인이라는 개념 자체에 조금 더 가깝다고 생각이 드는 게 아무래도 다수 클래스고, 로지스틱 회귀는 그냥 후보 머신 러닝 중에 하나가 더 맞다고 생각을 해서 피드백 반영을 해서…",24.42]]},"fb":{"dur":36.35,"lines":[["t","","처음에 그거(로지스틱 회귀)를 베이스라인으로 한 이유는 뭐예요?",0],["s","학생","그냥 베이스라인이라는 걸 잘 몰라 가지고 그냥 비교군이라고만 생각을 했었어서, 사실 쟤도 굉장히 괜찮은 비교 대상이 되지 않을까라고 생각해서 저걸 썼는데",4.17],["s","학생","이 피드백을 보고 알아보면서, 베이스라인에 조금 더 개념 자체에 가까운 게 그냥 가장 많이 나온 걸 선택하는 다수 클래스라고 생각을 해서 저걸로 코드랑 이 내용을 싹 바꿨습니다.",18.31],["t","","피드백도 두 가지나 봐서, 매우 좋은 발표였습니다.",31.37]]}};
  var TITLE = {
    c1: '① 팀 구술 · 10월 21일', c2: '② 팀 구술 · 11월 2일',
    sj: '③④ 개인 구술 · 11월 13일 · ' + N('정서진'), ms: '③④ 개인 구술 · 11월 16일 · ' + N('김민서'),
    wb: '③④ 개인 구술 · 11월 16일 · ' + N('김민서') + ' · 화이트보드를 앞에 두고',
    fa: '최종 구술 · 12월 2일 · 이슈 #3 화면을 띄워 놓고', fb: '최종 구술 · 12월 2일'
  };
  var IMG = { wb: 'assets/case_yeppi/whiteboard.jpg' };
  var txt = function (s) { return ANON ? s.replace(/서진이/g, '두근이') : s; };

  var css = document.createElement('style');
  css.textContent = [
    '.cs.yq{gap:40px}',
    '.cs.yq .cs-pic{flex:0 0 330px;justify-content:center;gap:18px}',
    '.cs.yq .cs-pic img{flex:none;width:100%;height:auto;object-fit:contain;border-radius:18px}',
    '.cs.yq .cs-pic .ctx{margin:0;font-size:21px;line-height:1.55;font-weight:600;color:var(--ink)}',
    '.cs.yq .cs-pic .ctx b{color:var(--teacher)}',
    '.cs.yq .cs-rec{gap:8px;justify-content:center}',
    '.yq .yqq{position:relative;display:block;padding:7px 70px 9px 18px;border-radius:16px;border:2px solid transparent;cursor:pointer;transition:background .15s,border-color .15s}',
    '.yq .yqq:hover{background:#f7f5ff;border-color:#e4defc}',
    '.yq .yqq .who,.yq .w .who{display:inline-block;font-size:16px;font-weight:800;padding:2px 10px;border-radius:8px;margin-bottom:3px}',
    '.yq .yqq.s .who,.yq .w .who{background:#e9f6df;color:#3d7a1c}.yq .yqq.t .who{background:#eeecff;color:var(--teacher)}',
    '.yq .yqq blockquote,.yq .w blockquote{margin:0;font-size:36px;line-height:1.36;font-weight:700;color:var(--ink);letter-spacing:-.01em;text-wrap:pretty}',
    '.yq .yqq.t blockquote{font-size:28px;font-weight:600;color:#4a4760}',
    '.yq .yqq .hl,.yq .w .hl{background:linear-gradient(transparent 58%,#ffe27a 58%)}',
    '.yq .yqq .ear{position:absolute;right:14px;top:50%;width:44px;height:44px;margin-top:-22px;border-radius:50%;background:#efeaff;color:var(--teacher);display:flex;align-items:center;justify-content:center;font-size:17px}',
    '.yq .yqq:hover .ear{background:var(--teacher);color:#fff}',
    '.yq .w{padding:4px 18px}',
    '.yq .w blockquote{font-size:31px}',
    '.yq .rec{font-size:24px;line-height:1.5;flex-shrink:0}',
    '.yq .rec>header{font-size:17px;padding:7px 16px}.yq .rec>header .k{font-size:15px}',
    '.yq .rec .rb{padding:10px 18px 12px}',
    '.yq .rec.log .rb{font-size:24px}.yq .rec.log .rb li{padding-left:20px;margin:0 0 6px}',
    '.yq .rec.issue .ick{gap:12px;margin:0 0 14px}',
    '.yq .rec.issue .ick i{flex:0 0 22px;height:22px;margin-top:7px}',
    '.yq .rec.issue .ick i.on::after{left:5px;top:1px;width:6px;height:12px}',
    '.yq .rec.issue .ick em{font-size:21px;margin-top:4px}',
    '.yq .fb{display:flex;align-items:stretch;gap:12px;font-size:23px;line-height:1.4;flex-shrink:0;margin-top:6px}',
    '.yq .fb>div{flex:1;border-radius:14px;padding:9px 18px 10px}',
    '.yq .fb>div b{display:block;font-size:16px;font-weight:800;margin-bottom:2px}',
    '.yq .fb .f{background:#fff3ec;border:1px solid #ffd9c7}.yq .fb .f b{color:var(--ai)}',
    '.yq .fb .g{background:#eef8e6;border:1px solid #cfe9bc}.yq .fb .g b{color:#3d7a1c}',
    '.yq .fb>i{align-self:center;font-style:normal;font-size:32px;font-weight:800;color:#b9b4cc}',
    '.wbone{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer}',
    '.wbone img{max-width:100%;max-height:590px;border-radius:20px;box-shadow:0 12px 34px rgba(0,0,0,.16);display:block}',
    '.wbone p{margin:0;font-size:22px;font-weight:700;color:var(--teacher);display:flex;align-items:center;gap:10px}',
    '.wbone p i{font-style:normal;width:40px;height:40px;border-radius:50%;background:var(--teacher);color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px}',
    /* 전체 화면 듣기 */
    '#yqv{position:absolute;inset:0;z-index:60;background:rgba(23,21,33,.6);display:none;align-items:center;justify-content:center}',
    '#yqv.on{display:flex}',
    '#yqv .in{width:1480px;height:840px;background:#fffdf8;border-radius:28px;box-shadow:0 30px 90px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden}',
    '#yqv header{display:flex;align-items:center;gap:14px;padding:22px 30px 12px}',
    '#yqv header b{font-size:24px;font-weight:800;color:var(--ink)}',
    '#yqv header span{font-size:16px;color:var(--muted);font-weight:600}',
    '#yqv header .x{margin-left:auto;width:48px;height:48px;border-radius:50%;border:0;background:#f0eef6;font-size:22px;cursor:pointer;color:#4a4760}',
    '#yqv .body{flex:1;min-height:0;display:flex;gap:30px;padding:4px 30px 0}',
    '#yqv .pic{flex:0 0 56%;display:flex;align-items:center}',
    '#yqv .pic img{width:100%;max-height:100%;object-fit:contain;border-radius:16px}',
    '#yqv .lines{flex:1;min-width:0;overflow:auto;padding:6px 0 30px}',
    '#yqv .l{display:flex;gap:16px;align-items:flex-start;padding:10px 16px;border-radius:14px;opacity:.35;transition:opacity .25s,background .25s;cursor:pointer}',
    '#yqv .l.done{opacity:.62}#yqv .l.on{opacity:1;background:#fff3bf}',
    '#yqv .l .who{flex:0 0 auto;font-size:17px;font-weight:800;padding:3px 10px;border-radius:8px;margin-top:9px}',
    '#yqv .l.s .who{background:#e9f6df;color:#3d7a1c}#yqv .l.t .who{background:#eeecff;color:var(--teacher)}',
    '#yqv .l .tx{font-size:36px;line-height:1.4;font-weight:700;color:var(--ink)}',
    '#yqv .l.t .tx{font-size:29px;font-weight:600;color:#4a4760}',
    '#yqv .has-pic .l .tx{font-size:30px}#yqv .has-pic .l.t .tx{font-size:25px}',
    '#yqv footer{display:flex;align-items:center;gap:18px;padding:14px 30px 20px;border-top:1px solid #efece4}',
    '#yqv .pp{width:60px;height:60px;border-radius:50%;border:0;background:var(--teacher);color:#fff;font-size:22px;cursor:pointer;flex:none}',
    '#yqv .bar{flex:1;height:10px;background:#ece9f6;border-radius:99px;position:relative;cursor:pointer}',
    '#yqv .bar i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--teacher);border-radius:99px}',
    '#yqv .tm{font-size:17px;color:var(--muted);font-variant-numeric:tabular-nums;min-width:110px;text-align:right}',
    '#yqv .hint{font-size:14px;color:var(--faint)}'
  ].join('\n');
  document.head.appendChild(css);

  var ttl = function (t, tag, cls) { return '<div class="ttl"><h2>' + t + '</h2>' + (tag ? '<span class="tag ' + (cls || '') + '">' + tag + '</span>' : '') + '</div>'; };
  var rec = function (kind, src, k, body, attr) { return '<div class="rec ' + kind + '"' + (attr || '') + '><header><b>' + src + '</b>' + (k ? '<span class="k">' + k + '</span>' : '') + '</header><div class="rb">' + body + '</div></div>'; };
  var left = function (f, ctx) { return '<div class="cs-pic"><img alt="" src="assets/art/case/' + f + '"><p class="ctx">' + ctx + '</p></div>'; };
  // 말한 것(누르면 녹음): 역할, 이름표, 말, 클립, 줄 번호
  var q = function (role, label, say, k, li, attr) {
    return '<div class="yqq ' + role + ' nonext" data-k="' + k + '" data-li="' + li + '"' + (attr || '') + '><span class="who">' + label + '</span><blockquote>“' + say + '”</blockquote><span class="ear">▶</span></div>';
  };
  // 쓴 것(README 등, 녹음 없음)
  var w = function (label, say, attr) { return '<div class="w"' + (attr || '') + '><span class="who">' + label + '</span><blockquote>“' + say + '”</blockquote></div>'; };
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
    notes: '이번에는 세 학생이 함께한 팀의 6주를 따라가 보겠습니다. 실제 학생들의 이야기를 두근이가 대신 연기합니다. 그림은 상상이고, 화면 오른쪽의 글과 목소리는 모두 실제 기록입니다.\n팀의 질문은 하루의 활동 패턴만으로 다음 날 수면 부족을 예측할 수 있느냐였습니다.' },

  { sec: '학생 사례', title: '고민 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('하루 활동 패턴만으로 다음 날 수면 부족을 예측할 수 있는가', '고민 · 10월', 's') +
    '<div class="cs yq">' + left('e2_connect.webp', '진로가 서로 다른 세 사람(생명과학 · 화학 · 간호 · 춤)이 <b>데이터를 먼저 찾고</b>, 셋의 관심을 엮을 수 있는 질문을 골랐습니다.') +
      '<div class="cs-rec">' +
        w('README · ' + N('김민서'), '춤을 추는 활동이 <span class="hl">수면시간과 수면의 질에 어떤 영향을 미치는지</span> 알고 싶었다.') +
        w('README · ' + N('정서진'), '학생들이 대부분 활동량도 많고 수면 시간도 중요하다고 생각했기 때문에 둘의 관계를 알고 싶었다.', ' data-s="1"') +
        rec('log', '팀 저장소 · README.md', '데이터', '<p>Kaggle Fitbit 활동 · 수면 기록 · <b>활동</b> 33명 864행 · <b>수면</b> 24명 411행</p><p class="dim">고강도 · 중강도 · 저강도 · 좌식 시간, 걸음 수 → 다음 날 수면 부족 여부(분류)</p>', ' data-s="2"') +
      '</div></div>'; },
    notes: '세 사람은 진로가 모두 달랐습니다. 생명과학, 간호, 춤. 그래서 데이터를 먼저 찾고, 셋의 관심을 엮을 수 있는 주제를 골랐습니다. 춤을 추는 학생은 춤이 잠에 어떤 영향을 주는지 궁금했다고 적었습니다.\n데이터는 캐글에 공개된 스마트워치 활동 · 수면 기록입니다.' },

  { sec: '학생 사례', title: '첫 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('구술평가로 결과물에 없는 "왜" 묻기', '① 팀 구술 · 10월 21일', 't') +
    '<div class="cs yq">' + left('e1_record.webp', '세 사람이 함께 답하는 팀 구술. 분류 문제라는 건 바로 답했지만, <b>어떤 열로 예측하는지</b>는 README에 적어 두고도 말하지 못했습니다.') +
      '<div class="cs-rec">' +
        q('t', '선생님', '어떤 열이 사용이 되죠? 이 데이터 중에서?', 'c1', 3) +
        q('s', '학생', '어…', 'c1', 4) +
        q('s', '학생 · 다시 묻자', '<span class="hl">수면 시간이랑 그 운동 데이터</span>인데, 고강도 운동 그거랑 그 움직인 횟수…', 'c1', 7) +
        fb('받은 피드백 · 이슈 #2 (같은 날)', '수면 시간을 그래프로 그려 보고, 수면 부족 기준을 팀원과 정해 log에 기록해 보세요.', '그래서', '두 번째 구술은 팀이 직접 그린 그래프를 띄워 놓고 답함', ' data-s="1"') +
      '</div></div>'; },
    notes: '첫 구술은 팀 전체가 함께 답합니다. 분류 문제라는 것은 바로 답했지만, 어떤 열을 쓰는지 묻자 말이 막혔습니다. README에 써 두었는데도요. 다시 물어서야 수면 시간과 운동 데이터라고 답했습니다.\n(인용을 누르면 실제 녹음이 나옵니다. Esc로 닫기)\n(→) 같은 날 팅커비스가 다음 단계 가이드를 쓰고, 제가 확인해 이슈로 올렸습니다. 두 번째 구술에서 팀은 직접 그린 그래프를 띄워 놓고 답했습니다. log에는 "구술평가 말하기 어려웠다"는 말이 남았습니다.' },

  { sec: '학생 사례', title: '두 번째 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('패턴이 안 보인다는 결과도 그대로 말하기', '② 팀 구술 · 11월 2일', 't') +
    '<div class="cs yq">' + left('s7_season.webp', '첫 피드백대로 활동량과 수면 부족을 그래프로 그려 본 뒤의 두 번째 구술. <b>기대했던 관계가 그래프에 나타나지 않았습니다.</b>') +
      '<div class="cs-rec">' +
        q('s', '학생', '활동량에 따른 수면 부족 비율이 일관되게 증가하거나 감소하는 그런 <span class="hl">경향을 찾지 못했습니다.</span>', 'c2', 2) +
        q('s', '학생', '선형으로만 볼 수 없는 그런 데이터가 아닌가 … 머신 러닝으로 여러 가지를 다 고려할 수 있는 그런 걸로…', 'c2', 3) +
        q('t', '선생님', '진짜 머신 러닝 했는데 크게 의미가 없으면 약간 주제를 바꿀 수도 있고…', 'c2', 5) +
        fb('받은 피드백 · 구술 중 선생님', '머신 러닝으로 확인해 보고, 의미가 없으면 주제를 바꿀 수도', '그래서', '주제를 바꾸지 않고, 예측이 되는지 끝까지 확인하기로', ' data-s="1"') +
      '</div></div>'; },
    notes: '두 번째 구술에서 팀은 그래프에서 뚜렷한 패턴을 찾지 못했다고 그대로 말했습니다. 선형으로만 볼 수 없는 데이터일 수 있으니 머신러닝으로 여러 요인을 함께 보겠다고 했습니다.\n저는 머신러닝을 해 보고도 의미가 없으면 주제를 바꿀 수도 있고, 눈에 안 보이던 것이 나오면 그것도 좋은 결과라고 했습니다.\n(→) 팀은 주제를 바꾸지 않고 끝까지 확인해 보기로 했습니다.' },

  { sec: '학생 사례', title: '구술 준비 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('개인 구술, 화이트보드를 앞에 두고 설명하기', '③④ 개인 구술 · 11월', 's') +
    '<div class="wbone nonext" data-k="wb" data-li="0"><img alt="yeppi 팀 화이트보드" src="' + IMG.wb + '">' +
      '<p><i>▶</i>누르면 이 화이트보드를 보며 설명하는 ' + N('김민서') + ' 학생의 목소리</p></div>'; },
    notes: '③④회차는 한 사람씩 모델을 설명하는 개인 구술입니다. 팀은 질문, 모델 후보, 랜덤 포레스트의 원리를 화이트보드에 정리해 두고, 구술 때 이것을 앞에 두고 자기 말로 설명했습니다.\n(화이트보드를 누르면 실제 녹음이 나옵니다)' },

  { sec: '학생 사례', title: '자기 말로 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('팀 과제 속 각자의 이해 듣기', '③④ 개인 구술 · 11월 13 · 16일', 't') +
    '<div class="cs yq">' + left('s9_explain.webp', '한 사람씩 답하는 개인 구술. 세 사람 모두 베이스라인을 "로지스틱 회귀"라고 답했지만, <b>왜 그렇게 정했는지는 설명하지 못했습니다.</b>') +
      '<div class="cs-rec">' +
        q('s', N('정서진') + ' · 11월 13일', '그 AUC가 가장 종합적으로 뭔가 평가를 하는 거라고 <span class="hl">하길래</span>', 'sj', 3) +
        q('t', '선생님', '하길래가 아니고, 그건 AI가 설명한 거고 ' + (ANON ? '두근이' : '서진이') + '가 이해한 걸 설명해야 돼요.', 'sj', 4) +
        q('s', N('김민서') + ' · 11월 16일', '분류 문제이니까 … 가장 적합하다고 생각한 게 로지스틱 회귀라서 선택했습니다.', 'ms', 1) +
        q('t', '선생님', '베이스라인의 설명은 좀 잘못되긴 했는데…', 'ms', 2) +
        fb('구술 중 바로 짚은 것', '“AI가 설명한 것” 말고 자기 이해로', '남은 숙제', '베이스라인은 무엇이어야 할까?', ' data-s="1"') +
      '</div></div>'; },
    notes: '개인 구술에서는 팀 과제라도 각자 자기 말로 설명해야 합니다. 세 사람 모두 베이스라인을 로지스틱 회귀라고 답했습니다.\n한 학생은 AUC를 왜 중요하게 봤는지 묻자 "가장 종합적이라고 하길래"라고 답했고, 저는 그건 AI가 설명한 것이니 네가 이해한 것을 말해 달라고 했습니다. 다른 학생도 베이스라인 설명이 맞지 않았습니다.\n(→) 베이스라인이 무엇이어야 하는지가 남은 숙제였습니다.' },

  { sec: '학생 사례', title: '팅커비스의 조언 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('AI 조교가 던진 세 가지 질문', '팅커비스 이슈 #3 · 11월 25일', 'ai') +
    '<div class="cs yq">' + left('s4_tinker.webp', '구술 기록과 팀 저장소를 <b>팅커비스가 함께 읽고 질문을 만들고</b>, 선생님이 확인해 이슈로 올렸습니다. 답은 주지 않고 질문만 던집니다.') +
      '<div class="cs-rec">' +
        '<div class="rec issue"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 종합: 강점과 최종 포스터 가이드</b><span class="k">교사 확인 뒤 게시 · 이슈 #3</span></header><div class="rb">' +
          '<div class="ick"><i class="on"></i><div>기준선 대비 균형 정확도 21% 향상이라고 적혀 있지만 기준선 값은 없는데, <b>21%가 어디서 나왔는지</b> 확인할 수 있을까요?<em class="take" data-s="1">→ 팀: 기준선과 모델 수치를 나란히 적음</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>아무것도 배우지 않고 찍는 기준이라면 <span class="hl">무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리에 둘까요?</span><em class="take" data-s="1">→ 팀: 베이스라인은 다수 클래스, 로지스틱 회귀는 후보 모델로</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>수면 부족 기준이 360분과 420분으로 다른데, <b>0.54는 몇 분 기준에서 나온 값</b>일까요?<em class="take" data-s="1">→ 팀: 420분 기준으로 정리</em></div></div>' +
        '</div></div>' +
      '</div></div>'; },
    notes: '구술을 모두 마친 뒤 팅커비스가 구술 기록과 저장소를 함께 읽고 질문 세 가지를 썼습니다. 제가 확인해 이슈로 올렸습니다. 답은 주지 않고 질문만 던집니다.\n21%는 어디서 나왔나요? 아무것도 배우지 않고 찍는 기준이라면 무엇이 베이스라인인가요? 기준이 360분인가요, 420분인가요?\n(→) 초록 글씨가 팀이 실제로 바꾼 것입니다. 같은 날 댓글에서는 README의 인사이트 하나가 데이터에 없는 값(최댓값 210분인데 360분 이상)이라는 점도 짚었습니다.' },

  { sec: '학생 사례', title: '방향 전환 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('피드백을 보고 기준선부터 다시 세우기', '팀 저장소 · 11월 27일 → 12월 2일', 's') +
    '<div class="cs yq">' + left('s8_models.webp', '이슈를 받은 뒤 사흘 동안 README를 22번, 코드를 한 번 고쳤습니다. <b>모델을 견줄 기준부터</b> 다시 세웠습니다.') +
      '<div class="cs-rec">' +
        rec('log', 'README.md · 11월 25일', '이전', '<ul><li>기준선 대비 <b>균형 정확도 21% 향상</b> <span class="dim">(기준선 값 없음)</span></li><li>VeryActiveMinutes 360분 이상일 때 오분류 21% 증가 <span class="dim">(데이터에 없는 값)</span></li></ul>') +
        rec('log', 'README.md · 12월 2일', '커밋 23개 뒤', '<ul><li>기준선 <b>다수 클래스</b> 0.544 → 랜덤 포레스트 <b>0.619</b> · AUC 0.639</li><li>분할을 20번 바꿔 다시 재면 평균 0.545 ± 0.061 · AUC 0.542</li><li><span class="hl">활동 기록만으로는 예측력이 약했다.</span></li></ul>', ' data-s="1"') +
        fb('이슈의 질문', '21%는 어디서? 베이스라인은 무엇?', '그래서', '기준을 세우고, 다시 재서 확인한 숫자로', ' data-s="2"') +
      '</div></div>'; },
    notes: '이슈를 받은 뒤 팀은 사흘 동안 README를 22번, 코드를 한 번 고쳤습니다.\n이전에는 기준선 대비 21% 향상이라는, 근거를 알 수 없는 숫자가 있었습니다. (→) 이제는 다수 클래스를 기준선으로 두고 랜덤 포레스트와 나란히 놓았습니다. 분할을 20번 바꿔 다시 재 보니 활동 기록만으로는 예측력이 약하다는 결론이 나왔고, 로지스틱 회귀(0.553)가 오히려 약간 높았다는 것까지 그대로 적었습니다.' },

  { sec: '학생 사례', title: '마지막 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('무엇을 왜 바꿨는지 말하는 마지막 구술', '최종 구술 · 12월 2일', 't') +
    '<div class="cs yq">' + left('e5_portfolio.webp', '마지막 구술에서 학생이 <b>이슈 #3 화면을 직접 띄워 놓고</b>, 베이스라인을 왜 바꿨는지 설명했습니다.') +
      '<div class="cs-rec">' +
        q('s', '학생 · 이슈를 띄워 놓고', '두 번째 보면은 ‘무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리를 둘까요?’라는 게 있는데…', 'fa', 1) +
        q('s', '학생', '베이스라인이라는 걸 잘 몰라 가지고 그냥 <span class="hl">비교군이라고만</span> 생각을 했었어서…', 'fb', 1) +
        q('s', '학생', '… 가장 많이 나온 걸 선택하는 다수 클래스라고 생각을 해서 <span class="hl">코드랑 이 내용을 싹 바꿨습니다.</span>', 'fb', 2) +
        q('t', '선생님', '피드백도 두 가지나 봐서, 매우 좋은 발표였습니다.', 'fb', 3) +
        fb('10월 첫 구술', '“어떤 열이 사용돼요?”에 답하지 못함', '12월 마지막 구술', '무엇을 왜 바꿨는지 자기 말로 설명', ' data-s="1"') +
      '</div></div>'; },
    notes: '오늘 마지막 구술에서 학생은 이슈 화면을 직접 띄워 놓고, 베이스라인을 다수 클래스로 바꾸고 로지스틱 회귀는 후보 모델로 옮겼다고 설명했습니다. 처음에는 베이스라인을 그냥 비교군이라고만 생각했다고도 말했습니다.\n결론도 솔직했습니다. 활동 패턴만으로는 정확히 예측하기 어렵고, 스트레스나 생활 습관 같은 변수가 필요하다고 했습니다.\n(→) 첫 구술에서 어떤 열을 쓰는지 말하지 못하던 팀이, 마지막에는 무엇을 왜 바꿨는지를 자기 말로 설명했습니다.' }
  ];

  var S = window.SLIDES || [], first = -1, rest = [];
  S.forEach(function (s, i) { if (s.sec === '학생 사례') { if (first < 0) first = rest.length; } else rest.push(s); });
  if (first < 0) first = rest.length;
  window.SLIDES = rest.slice(0, first).concat(CASE, rest.slice(first));

  // ── 전체 화면 듣기: 인용(.yqq) · 화이트보드(.wbone)를 누르면 연다. Esc 닫기 · 스페이스 재생/멈춤 · ←→ 앞뒤 줄 ──
  if (!stage) return;
  var V = document.createElement('div'); V.id = 'yqv'; V.className = 'nonext'; stage.appendChild(V);
  var AU = new Audio(); AU.preload = 'none';
  var C = null, K = '', raf = 0, bad = false;
  var fmt = function (t) { t = Math.max(0, t || 0); return Math.floor(t / 60) + ':' + ('0' + Math.floor(t % 60)).slice(-2); };
  function lineAt(t) { var L = C.lines, on = -1; for (var i = 0; i < L.length; i++) if (t >= L[i][3]) on = i; return on; }
  function paint() {
    if (!C) return;
    var t = AU.currentTime, on = lineAt(t), els = V.querySelectorAll('.l');
    els.forEach(function (e, i) { e.classList.toggle('on', i === on); e.classList.toggle('done', i < on); });
    if (on >= 0 && els[on] && els[on].dataset.seen !== '1') { els.forEach(function (e) { e.dataset.seen = ''; }); els[on].dataset.seen = '1'; els[on].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    var d = C.dur || AU.duration || 1;
    V.querySelector('.bar i').style.width = Math.min(100, t / d * 100) + '%';
    V.querySelector('.tm').textContent = bad ? '녹음 파일을 불러오지 못함' : fmt(t) + ' / ' + fmt(d);
    V.querySelector('.pp').textContent = AU.paused ? '▶' : '❚❚';
    raf = requestAnimationFrame(paint);
  }
  function open(k, li) {
    C = CLIPS[k]; K = k; if (!C) return; bad = false;
    var pic = IMG[k];
    V.innerHTML = '<div class="in' + (pic ? ' has-pic' : '') + '"><header><b>' + TITLE[k] + '</b><span>실제 녹음 · 인용한 대목만 이어 붙임</span><button class="x" type="button" aria-label="닫기">✕</button></header>' +
      '<div class="body">' + (pic ? '<div class="pic"><img alt="" src="' + pic + '"></div>' : '') + '<div class="lines">' +
      C.lines.map(function (l, i) { return '<div class="l ' + l[0] + '" data-i="' + i + '"><span class="who">' + (l[0] === 't' ? '선생님' : N(l[1])) + '</span><span class="tx">“' + txt(l[2]) + '”</span></div>'; }).join('') +
      '</div></div><footer><button class="pp" type="button" aria-label="재생">▶</button><div class="bar"><i></i></div><span class="tm"></span><span class="hint">스페이스 재생 · ←→ 줄 이동 · Esc 닫기</span></footer></div>';
    V.classList.add('on');
    AU.pause();
    var want = k, start = C.lines[li || 0][3];
    var go = function () { if (K !== want) return; try { AU.currentTime = start; } catch (e) {} AU.play().catch(function () {}); };
    // 클립을 통째로 받아 blob으로 재생한다(어느 서버에서든 줄 이동이 되도록)
    getClip(k).then(function (url) {
      if (K !== want) return;
      if (AU.src !== url) { AU.src = url; AU.addEventListener('loadedmetadata', go, { once: true }); } else go();
    }).catch(function () { bad = true; });
    cancelAnimationFrame(raf); paint();
  }
  var BLOB = {};
  function getClip(k) {
    if (!BLOB[k]) BLOB[k] = fetch('assets/case_yeppi/audio/' + k + '.m4a').then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { return URL.createObjectURL(b); });
    return BLOB[k];
  }
  function close() { AU.pause(); V.classList.remove('on'); C = null; K = ''; cancelAnimationFrame(raf); }
  function seekLine(d) { var i = Math.max(0, Math.min(C.lines.length - 1, lineAt(AU.currentTime) + d)); AU.currentTime = C.lines[i][3]; AU.play().catch(function () {}); }
  stage.addEventListener('click', function (e) {
    if (V.contains(e.target)) return;
    var x = e.target.closest('.yqq[data-k], .wbone[data-k]'); if (!x) return;
    e.stopPropagation(); open(x.dataset.k, +x.dataset.li || 0);
  });
  V.addEventListener('click', function (e) {
    e.stopPropagation();
    var x = e.target;
    if (x === V || x.closest('.x')) return close();
    if (!C) return;
    var l = x.closest('.l'); if (l) { AU.currentTime = C.lines[+l.dataset.i][3]; AU.play().catch(function () {}); return; }
    if (x.closest('.pp')) { if (AU.paused) AU.play().catch(function () {}); else AU.pause(); return; }
    var bar = x.closest('.bar'); if (bar) { var r = bar.getBoundingClientRect(); AU.currentTime = Math.max(0, (e.clientX - r.left) / r.width) * (C.dur || AU.duration || 0); }
  });
  window.addEventListener('keydown', function (e) {
    if (!V.classList.contains('on')) return;
    var k = e.key; e.stopPropagation();
    if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); close(); }
    else if (k === ' ' || k === 'Enter' || k === 'k') { e.preventDefault(); if (AU.paused) AU.play().catch(function () {}); else AU.pause(); }
    else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown') { e.preventDefault(); seekLine(1); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); seekLine(-1); }
  }, true);
  AU.addEventListener('ended', function () { if (C) paint(); });
  window.YQV = { open: open, close: close, audio: AU };
})();
