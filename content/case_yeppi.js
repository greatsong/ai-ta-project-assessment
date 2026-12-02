/* 학생 사례 후보: E반 yeppi 팀(김민서 · 윤서희 · 정서진). 주소에 ?case=yeppi 를 붙이면 '학생 사례'(마루 이야기) 장들을 이 8장으로 바꾼다.
   ?short 와 함께 써도 된다(이 8장은 모두 남는다). ?anon 이면 학생 이름 대신 '두근이'.
   근거: 구술 기록 시트(받아 적은 글), 구술 녹음(누가 말했는지는 선생님이 들어 보고 확인 · 2026-12-02; 11/2 팀 구술은 확인 못 해 '학생'), 팀 저장소 README · 이슈 #3, 커밋 기록, 팀 화이트보드(2026-12-02 정리).
   구술 장 원칙: 그림 + 학생의 말(필요하면 선생님의 말)만 큰 따옴표로. 정리 글은 넣지 않고 발표자 노트에 둔다.
   인용을 누르면 그 인용부터 같은 장의 인용이 차례로 녹음과 함께 이어진다(다시 누르면 멈춤). 화이트보드를 누르면 설명 녹음과 자막.
   녹음 클립(assets/case_yeppi/audio)은 인용한 대목만 잘라 이어 붙인 것. 줄 시각은 클립 안의 초. */
(function () {
  if (!/[?&]case=yeppi\b/.test(location.search)) return;
  var ANON = /[?&]anon/.test(location.search);
  var N = function (name) { return ANON ? '두근이' : name; };
  var stage = document.getElementById('stage');

  // [역할 t·s, 이름, 말, 시작 초] · 만든 곳: scratchpad aud_scripts/clips.py
  var CLIPS = {"c1":{"dur":30.9,"lines":[["t","","이 주제를 고른 이유는 뭐예요?",0],["s","정서진","최대한 맞출 수 있는 부분이 뭘까 생각하다가, 그런 쪽으로 좀 해 보려고 하다가 인체라는 그런 주제가 딱 떠올랐고, 그거에 맞춰서 데이터를 찾았는데 이 데이터가 여러 면에서 활용하면 좋을 것 같아서",2.58],["t","","다른 데이터는 또 어떤 후보들이 있었어요?",19.18],["s","정서진","카페인을 섭취한 뒤에 다음 날에 뭐 활발하게 활동할 수 있는가.",23.24],["t","","네, 좋고요.",28.88]]},"c2":{"dur":60.3,"lines":[["t","","또 다른 그래프에서 좀 의미 있게 발견된 패턴 있었나요?",0.05],["s","학생","이 활동량을 고강도 활동이랑 중강도 활동, 그리고 저강도 활동 이렇게 세 개로 범주화해서 했는데요.",4.78],["s","학생","근데 … 활동량에 따른 수면 부족 비율이 일관되게 증가하거나 감소하는 그런 경향을 찾지 못했습니다.",14.34],["s","학생","사실은 선형으로만 볼 수 없는 그런 데이터가 아닌가라는 … 생각을 해 봤고,",27.95],["s","학생","그래서 이제 그 머신 러닝으로 분석을 할 때 좀 여러 가지를 다 고려할 수 있는 그런 걸로…",37.03],["t","","만약에 진짜 머신 러닝 했는데 크게 의미가 없으면 약간 주제를 바꿀 수도 있고,",45.79],["t","","아니면 우리 눈에는 아무것도 안 보였는데 머신 러닝을 했더니 결과가 뭔가 나오더라 … 하면 되게 좋은 결과가 나올 것 같아요.",50.77]]},"sj":{"dur":45.85,"lines":[["t","","아까 AUC를 왜 중요하다고 생각했어요? 다른 지표도 있는데.",0],["s","정서진","AUC가 이게 약간 가장 종합적인 것 같다고 생각을 했고…",4.29],["s","정서진","너무… 아, 말을 말로 뭐 설명을 못 하겠어.",14.14],["s","정서진","그 AUC가 가장 종합적으로 뭔가 평가를 하는 거라고 하길래",19.22],["t","","지금 여기서는 하길래가 아니고, 그건 AI가 설명한 거고 서진이가 이해한 걸 설명해야 돼요.",26.64],["t","","‘이런 이유 때문에 AUC는 이런 거를 하는 평가지표이기 때문에, 저희 문제에서는 AUC를 선택하는 게 좋다고 판단했습니다’ 라고 하면 돼요. 알았죠?",33.48]]},"ms":{"dur":19.15,"lines":[["t","","왜 베이스라인을 로지스틱 회귀로 했죠?",0],["s","김민서","분류 문제이니까 수치상으로 따졌을 때나 회귀로 따졌을 때 가장 적합하다고 생각한 게 로지스틱 회귀라서 선택했습니다.",3.73],["t","","네, 일단 알겠고요. 베이스라인의 설명은 좀 잘못되긴 했는데…",14.83]]},"wb":{"dur":19.3,"lines":[["t","","랜덤 포레스트 원리와 하이퍼파라미터 설명해 주세요.",0],["s","김민서","랜덤 포레스트란 여러 개의 결정 트리를 무작위로 만들어 예측을 모은 뒤 결과를 나타내는 것이고요.",5.53],["s","김민서","하이퍼파라미터란 머신 러닝이 학습하기 전 사람이나 튜닝 기구가 미리 정하는 설정값입니다.",12.45]]},"fa":{"dur":40.35,"lines":[["s","정서진","원래는 여기서 피드백 반영한 게 있다면, 원래 저희가 선택했던 게 로지스틱 회귀였는데, 선생님 그 이슈에 나온 그걸 봤을 때",0],["s","정서진","여기 두 번째 보면은 ‘무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리를 둘까요?’라는 게 있는데",14.23],["s","정서진","저희도 생각을 해 봤을 때 솔직히 베이스라인이라는 개념 자체에 조금 더 가깝다고 생각이 드는 게 아무래도 다수 클래스고, 로지스틱 회귀는 그냥 후보 머신 러닝 중에 하나가 더 맞다고 생각을 해서 피드백 반영을 해서…",24.42]]},"fb":{"dur":36.35,"lines":[["t","","처음에 그거(로지스틱 회귀)를 베이스라인 한 이유는 뭐예요?",0],["s","정서진","그냥 베이스라인이라는 걸 잘 몰라 가지고 그냥 비교군이라고만 생각을 했었어서, 사실 쟤도 굉장히 괜찮은 비교 대상이 되지 않을까라고 생각해서 저걸 썼는데",4.17],["s","정서진","이 피드백을 보고 알아보면서, 베이스라인에 조금 더 개념 자체에 가까운 게 그냥 가장 많이 나온 걸 선택하는 다수 클래스라고 생각을 해서 저걸로 코드랑 이 내용을 싹 바꿨습니다.",18.31],["t","","피드백도 두 가지나 봐서, 매우 좋은 발표였습니다.",31.37]]}};
  // 클립마다 받아 적은 낱말 [말, 시작 초, 끝 초](이 Mac에서 whisper로) · 재생할 때 화면 낱말과 맞춰 한 낱말씩 밝힌다
  var CW = {"c1":[["이",0.0,0.58],["주제를",0.58,0.92],["고른",0.92,1.14],["이유는",1.14,1.44],["뭐예요?",1.44,1.68],["최대한",2.44,3.28],["맞출",3.28,3.64],["수",3.64,3.78],["있는",3.78,4.04],["부분이",4.04,4.48],["뭘까",4.48,4.88],["생각하다가",4.88,5.7],["그런",6.2,6.7],["쪽으로",6.7,7.34],["좀",7.34,7.62],["해보려고",7.62,8.36],["하다가",8.36,8.68],["인체라는",9.46,9.96],["주제가",11.4,11.9],["딱",11.9,12.06],["떠올랐고",12.06,12.68],["그거에",12.68,13.44],["맞춰서",13.44,13.92],["데이터를",13.92,14.44],["찾았는데",14.44,15.06],["이",15.06,15.92],["데이터가",15.92,16.42],["여러",17.1,17.6],["의미를",17.6,18.02],["활용하면",18.02,18.62],["좋을",18.62,18.76],["것",18.76,18.98],["같아서",18.98,19.24],["다른",19.24,19.92],["데이터는",19.92,20.42],["또",20.42,20.46],["어떤",20.46,20.68],["후보들이",20.68,21.06],["있었어요?",21.06,21.46],["카페인을",23.32,24.16],["섭취한",24.16,24.82],["뒤에",24.82,25.04],["다음",25.04,25.62],["달에",25.62,26.14],["활발하게",27.06,27.56],["활동할",27.56,27.96],["수",27.96,28.06],["있는",28.06,28.18],["것",28.18,28.34],["같아요.",28.34,28.7],["네",29.32,29.82],["좋고요",30.26,30.76]],"c2":[["네.",0.64,1.14],["또",1.24,1.48],["다른",1.48,1.92],["그래프에서",1.92,2.42],["의미",2.42,2.86],["있게",2.86,2.96],["발견된",2.96,3.5],["패턴이",3.5,3.82],["있었나요?",3.82,4.22],["네.",4.62,5.06],["활동량을",7.92,8.8],["고강도",9.52,10.02],["활동이랑",10.02,10.52],["중강도",10.52,11.1],["활동",11.1,11.44],["그리고",11.44,11.66],["저강도",11.66,12.1],["활동",12.1,12.36],["이렇게",12.36,12.46],["세",12.46,12.68],["개로",12.68,12.88],["범주화해서",12.88,13.48],["했는데요.",13.96,14.46],["그런데",15.36,15.8],["이제",15.8,16.22],["활동량",16.22,16.78],["이렇게",16.78,17.08],["세",17.08,17.52],["개로",17.52,17.8],["활동량을",17.8,18.66],["나눠서",18.66,19.24],["했는데",19.24,19.38],["활동량에",19.38,20.08],["따른",20.08,20.46],["수면",20.46,20.88],["부족",20.88,21.14],["비율이",21.14,21.62],["일관되게",22.34,22.84],["증가하거나",22.84,23.48],["감소하는",23.48,24.38],["그런",24.38,25.06],["경향을",25.48,25.98],["찾지",25.98,26.8],["못했습니다.",26.8,27.22],["사실은",27.72,28.22],["선형으로만",28.82,29.32],["볼",29.32,29.56],["수",29.56,29.74],["없는",29.74,30.14],["데이터가",30.92,31.42],["아닌가",31.42,31.82],["하는",31.82,32.0],["분석",32.44,32.94],["결과를",34.56,35.06],["생각을",35.06,35.54],["해봤고",35.54,36.18],["그래서",36.18,36.44],["머신러닝으로",38.44,38.94],["분석을",38.94,39.5],["할",39.5,39.64],["때",39.64,39.9],["여러",40.58,41.08],["가지를",41.08,41.98],["다",41.98,42.08],["고려할",42.08,42.54],["수",42.54,42.7],["있는",42.7,42.92],["그런",42.92,43.22],["걸로",43.22,43.48],["해봐야",44.28,44.78],["되지",44.78,44.94],["않을까",44.94,45.24],["만약에",46.02,46.78],["진짜",46.78,47.08],["머신러닝을",47.08,47.78],["했는데",47.78,47.92],["크게",47.92,48.18],["의미가",48.18,49.08],["없으면",49.08,49.44],["주제를",49.44,50.18],["바꿀",50.18,50.5],["수도",50.5,50.62],["있고",50.62,50.9],["아니면",50.9,51.64],["진짜",51.64,52.22],["여기에서",52.22,52.7],["우리",52.7,53.24],["눈에는",53.24,53.48],["아무것도",53.48,53.72],["안",53.72,53.8],["보였는데",53.8,54.22],["머신러닝을",54.22,54.78],["했더니",54.78,55.04],["결과가",55.04,55.4],["뭔가",55.4,55.5],["나오더라",55.5,55.98],["특히",55.98,56.58],["이런",56.58,56.92],["이런",56.92,57.06],["모델로",57.06,57.46],["하니까",57.46,57.62],["되게",57.62,57.92],["결과가",57.92,58.38],["잘",58.38,58.48],["나오더라고",58.48,58.84],["하면",58.84,59.04],["되게",59.04,59.2],["좋은",59.2,59.44],["결과",59.44,59.62],["나올",59.62,59.8],["것",59.8,59.94],["같아요",59.94,60.14]],"sj":[["아까",0.46,0.96],["AUC를",0.96,1.68],["왜",1.68,1.94],["중요하다고",2.68,3.18],["생각했어요?",3.18,3.58],["다른",3.64,3.76],["지표도",3.76,4.18],["있는데",4.18,4.36],["AUC가",6.94,7.44],["이게",7.94,8.44],["약간",9.04,9.54],["가장",9.54,10.02],["종합적인",11.48,11.98],["것",11.98,12.18],["같다고",12.18,12.46],["생각을",12.46,12.68],["했고",12.68,13.56],["너무",14.76,15.26],["말을",17.52,18.02],["말로",18.02,18.5],["설명",18.5,18.78],["못하겠어요",18.78,19.32],["AUC가",21.48,21.98],["가장",21.98,22.36],["종합적으로",23.8,24.3],["뭔가",24.3,24.7],["평가를",24.7,25.2],["하는",25.2,25.4],["거라고",25.4,26.16],["하길래",26.16,26.76],["그러니까요.",26.76,27.44],["지금",27.46,27.56],["여기서는",27.56,27.98],["하길래가",27.98,28.46],["아니고",28.46,28.7],["그건",28.7,29.46],["AI가",29.46,30.22],["설명한",30.22,30.64],["거고",30.64,30.9],["서진이가",30.9,31.78],["이해한",31.78,32.24],["걸",32.24,32.34],["설명해야",32.34,32.72],["돼요.",32.72,32.92],["그래서",33.26,33.66],["이런",34.32,34.82],["이유",34.82,35.14],["때문에",35.14,35.52],["AUC는",35.96,36.46],["이런",36.46,36.72],["거를",36.72,37.16],["하는",37.16,37.28],["평가",37.28,38.1],["지표이기",38.1,38.48],["때문에",38.48,38.8],["저희",38.8,39.44],["문제에서는",39.44,40.14],["그",40.14,40.54],["AUC를",40.54,41.08],["그런",41.08,41.76],["이유로",41.76,42.18],["선택하는",42.18,42.7],["게",42.7,42.96],["좋다고",42.96,43.78],["판단했습니다.",43.78,44.18],["라고",44.44,44.66],["하면",44.66,45.28],["돼요.",45.28,45.5],["알았죠?",45.52,45.74]],"ms":[["왜죠?",0.0,0.32],["왜",0.34,0.56],["베이스라인을",0.56,1.14],["로지스틱",1.14,1.6],["회귀라고",1.6,1.86],["했죠?",1.86,2.0],["분류",3.56,4.06],["문제이니까",4.06,4.68],["수치상으로",5.34,5.84],["따졌을",5.84,6.72],["때나",6.72,7.0],["회귀로",7.0,7.6],["따졌을",7.6,8.36],["때",8.36,8.58],["가장",8.58,9.18],["적합하다고",9.76,10.26],["생각한",10.26,10.82],["게",10.82,10.96],["로지스틱",10.96,11.68],["회귀라서",11.68,12.16],["선택했습니다.",12.7,13.2],["네",14.38,14.88],["일단",14.88,15.14],["알겠고요.",15.14,15.64],["베이스라인의",17.08,17.58],["설명은",17.58,18.22],["좀",18.22,18.32],["잘못되긴",18.32,18.82],["했는데",18.82,19.0]],"wb":[["일단",0.56,1.06],["그러면",1.06,1.38],["랜덤",2.14,2.64],["포레스트",2.64,2.9],["원리와",2.9,3.56],["하이퍼",3.56,3.92],["파라미터",3.92,4.46],["설명해주세요.",4.46,5.02],["랜덤",5.36,5.88],["포레스트란",5.88,6.58],["여러",6.58,6.82],["개의",6.82,7.22],["결정",7.22,7.56],["트리를",7.56,7.9],["무작위로",7.9,8.56],["만들어",8.56,8.88],["예측을",8.88,9.52],["모은",9.52,9.86],["뒤",9.86,9.96],["결과를",9.96,10.52],["나타내는",10.52,11.12],["것이고요.",11.12,11.72],["하이퍼",12.5,13.02],["파라미터란",13.42,13.92],["머신러닝에",14.54,15.04],["학습하기",15.04,15.56],["전",15.56,15.8],["사람이나",15.8,16.36],["튜닝",16.36,16.8],["기구가",16.8,17.32],["미리",17.32,17.72],["정하는",17.72,18.12],["설정값입니다.",18.12,19.02]],"fa":[["원래는",0.0,0.48],["여기서",0.48,0.8],["피드백",0.8,1.22],["반영한",1.22,1.52],["게",1.52,1.54],["있다면",1.54,1.8],["원래",1.8,2.06],["저희가",2.06,2.32],["선택했던",2.32,2.88],["게",2.88,3.06],["로지스틱",3.06,3.66],["획이었는데",3.66,4.52],["선생님",5.22,5.72],["이슈?",6.64,7.14],["여기",7.88,8.26],["리듬이",8.26,8.94],["이슈에",8.94,9.32],["나온",9.32,9.58],["그걸",10.22,10.72],["봤을",10.72,11.18],["때",11.18,11.4],["네,",12.6,13.36],["이슈",13.42,13.82],["여기",16.54,17.3],["두",17.3,18.06],["번째",18.06,18.42],["보면은",18.42,19.08],["무엇을",19.08,19.72],["베이스라인으로",19.72,20.44],["소개하고",20.44,20.96],["로지스틱",21.56,22.06],["획은",22.06,22.24],["어떤",22.24,22.44],["자리를",22.44,22.68],["둘까요?",22.68,23.02],["라는",23.06,23.2],["게",23.2,23.38],["있는데",23.38,23.66],["저희도",24.48,25.24],["생각을",25.24,25.46],["해봤을",25.46,25.9],["때",25.9,26.14],["솔직히",26.14,26.46],["베이스라인이라는",26.96,27.46],["개념",27.46,27.96],["자체에",27.96,28.32],["조금",28.32,28.54],["더",28.54,28.7],["가깝다고",28.7,29.24],["생각이",29.24,29.56],["드는",29.56,30.14],["게",30.14,30.42],["아무래도",30.42,31.32],["더",31.32,31.9],["다수",31.9,32.16],["클래스고",32.16,32.66],["로직스틱",32.66,33.38],["회계는",33.38,33.72],["그냥",33.72,33.9],["후보",33.9,34.52],["머신러닝",34.52,35.14],["중에",35.14,35.34],["하나가",35.34,36.06],["더",36.06,36.78],["맞다고",36.78,37.16],["생각을",37.16,37.44],["해서",37.44,37.76],["그걸",37.76,38.58],["여기서",38.58,38.84],["피드백",38.84,39.46],["반영을",39.46,39.92],["해서",39.92,40.2]],"fb":[["네.",0.0,0.56],["처음에",1.2,1.98],["그거를",1.98,2.2],["베이스라인",2.2,2.78],["한",2.78,2.92],["이유는",2.92,3.42],["뭐예요?",3.42,3.68],["그래서",4.09,4.48],["그냥",4.48,4.86],["베이스라인이라는",7.28,7.78],["걸",8.22,8.72],["잘",8.72,8.88],["몰라가지고",8.88,9.5],["그냥",9.5,9.66],["비교분이라고만",10.08,10.58],["생각을",10.58,10.84],["했었어서",10.84,11.42],["비교를",11.9,12.4],["하려면",12.4,12.86],["사실",13.44,13.94],["쟤도",13.94,14.54],["굉장히",14.54,14.86],["괜찮은",14.86,15.7],["비교",15.7,16.46],["대상으로",16.46,16.86],["되지",16.86,17.02],["않을까라고",17.02,17.44],["생각해서",17.44,17.78],["저걸",17.78,18.04],["했었는데",18.04,18.42],["이제",18.42,19.18],["이",19.18,20.08],["피드백을",20.08,20.7],["보고",20.7,20.9],["알아보면서",20.9,21.64],["베이스라인에",21.64,22.36],["조금",22.36,22.6],["더",22.6,22.86],["개념",22.86,23.3],["자체에",23.3,23.56],["가까운",23.56,23.94],["게",23.94,24.1],["그냥",24.1,24.96],["가장",24.96,25.38],["많이",25.38,25.58],["나온",25.58,25.84],["걸",25.84,25.96],["선택하는",25.96,26.34],["다스",26.34,26.56],["클래스라고",26.56,27.04],["생각을",27.04,27.26],["해서",27.26,27.52],["저걸로",27.52,28.4],["코드랑",28.4,28.9],["이",28.9,29.32],["내용을",29.32,29.96],["싹",29.96,30.18],["바꿨습니다.",30.18,30.84],["피드백도",31.44,31.94],["두",31.94,32.34],["가지나",32.34,32.76],["봐서",33.18,33.68],["매우",33.68,34.28],["좋은",34.28,35.0],["발표였습니다.",35.76,36.26]]};
  var txt = function (s) { return ANON ? s.replace(/서진이/g, '두근이') : s; };

  var css = document.createElement('style');
  css.textContent = [
    '.cs.yq{gap:44px}',
    '.cs.yq .cs-pic{flex:0 0 360px;justify-content:center}',
    '.cs.yq .cs-pic img{flex:none;width:100%;height:auto;object-fit:contain;border-radius:18px}',
    '.cs.yq .cs-rec{gap:10px;justify-content:center}',
    '.yq .yqq{position:relative;display:block;padding:8px 70px 10px 18px;border-radius:16px;border:2px solid transparent;cursor:pointer;transition:background .2s,border-color .2s}',
    '.yq .yqq:hover{background:#f7f5ff;border-color:#e4defc}',
    '.yq .yqq.yq-on{background:#fffbea;border-color:#ffd84d;box-shadow:0 10px 28px rgba(224,168,0,.18)}',
    '.yq .cs-rec .yqq,.yq .cs-rec .w{transition:opacity .25s,background .2s,border-color .2s,box-shadow .2s}',
    '.yq .cs-rec.yq-playing .yqq:not(.yq-on):not(.yq-done),.yq .cs-rec.yq-playing .w{opacity:.3}',
    '.yq .yqq.yq-on .hl{background:none}',
    '.yq .yqq.yq-on .wd,.wbone .sub .wd{color:#bdb9cc;transition:color .12s}',
    '.yq .yqq.yq-on .wd.said,.wbone .sub .wd.said{color:var(--ink)}.yq .yqq.t.yq-on .wd.said{color:#4a4760}',
    '.yq .yqq.yq-on .wd.now,.wbone .sub .wd.now{color:var(--ink);background:#ffd84d;border-radius:6px;box-shadow:0 0 0 4px #ffd84d}',
    '.yq .yqq .who,.yq .w .who{display:inline-block;font-size:16px;font-weight:800;padding:2px 10px;border-radius:8px;margin-bottom:3px}',
    '.yq .yqq.s .who{background:#e9f6df;color:#3d7a1c}.yq .yqq.t .who{background:#eeecff;color:var(--teacher)}.yq .w .who{background:#eef1f5;color:#57606a}',
    '.yq .yqq blockquote,.yq .w blockquote{margin:0;font-size:36px;line-height:1.36;font-weight:700;color:var(--ink);letter-spacing:-.01em;text-wrap:pretty}',
    '.yq .yqq.t blockquote{font-size:28px;font-weight:600;color:#4a4760}',
    '.yq .yqq .hl,.yq .w .hl{background:linear-gradient(transparent 58%,#ffe27a 58%)}',
    '.yq .yqq .ear{position:absolute;right:14px;top:50%;width:44px;height:44px;margin-top:-22px;border-radius:50%;background:#efeaff;color:var(--teacher);display:flex;align-items:center;justify-content:center;font-size:16px}',
    '.yq .yqq:hover .ear,.yq .yqq.yq-on .ear{background:var(--teacher);color:#fff}',
    '.yq .w{padding:4px 18px}',
    '.yq .w blockquote{font-size:32px}',
    '.yq .rec{font-size:25px;line-height:1.5;flex-shrink:0}',
    '.yq .rec>header{font-size:17px;padding:7px 16px}.yq .rec>header .k{font-size:15px}',
    '.yq .rec .rb{padding:10px 18px 12px}',
    '.yq .rec.log .rb{font-size:25px}.yq .rec.log .rb li{padding-left:20px;margin:0 0 6px}',
    '.yq .rec.issue .ick{gap:12px;margin:0 0 14px}',
    '.yq .rec.issue .ick i{flex:0 0 22px;height:22px;margin-top:7px}',
    '.yq .rec.issue .ick i.on::after{left:5px;top:1px;width:6px;height:12px}',
    '.yq .rec.issue .ick em{font-size:21px;margin-top:4px}',
    '.wbone{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;cursor:pointer}',
    '.wbone img{max-width:100%;max-height:560px;border-radius:20px;box-shadow:0 12px 34px rgba(0,0,0,.16);display:block}',
    '.wbone .sub{min-height:58px;max-width:1240px;display:flex;align-items:center;gap:14px;font-size:30px;line-height:1.35;font-weight:700;color:var(--ink);text-align:left}',
    '.wbone .sub .ear{flex:none;width:44px;height:44px;border-radius:50%;background:var(--teacher);color:#fff;display:flex;align-items:center;justify-content:center;font-size:16px}',
    '.wbone .sub .who{flex:none;font-size:16px;font-weight:800;padding:2px 10px;border-radius:8px;background:#e9f6df;color:#3d7a1c}',
    '.wbone .sub .who.t{background:#eeecff;color:var(--teacher)}',
    '.yq-mute .yqq .ear,.yq-mute .wbone .sub{display:none}.yq-mute .yqq,.yq-mute .wbone{cursor:default}.yq-mute .yqq:hover{background:none;border-color:transparent}'
  ].join('\n');
  document.head.appendChild(css);

  var ttl = function (t, tag, cls) { return '<div class="ttl"><h2>' + t + '</h2>' + (tag ? '<span class="tag ' + (cls || '') + '">' + tag + '</span>' : '') + '</div>'; };
  var rec = function (kind, src, k, body, attr) { return '<div class="rec ' + kind + '"' + (attr || '') + '><header><b>' + src + '</b>' + (k ? '<span class="k">' + k + '</span>' : '') + '</header><div class="rb">' + body + '</div></div>'; };
  var pic = function (f) { return '<div class="cs-pic"><img alt="" src="assets/art/case/' + f + '"></div>'; };
  // 말한 것: 역할, 이름표, 말, 클립, 시작 줄, 끝 줄(이 줄 앞에서 멈춤 · 없으면 다음 줄)
  // 낱말마다 감싸 둔다(재생할 때 녹음과 맞춰 한 낱말씩 밝힌다)
  var wrapW = function (html) { return html.split(/(<[^>]+>)/).map(function (s) { return s.charAt(0) === '<' ? s : s.replace(/\S+/g, '<span class="wd">$&</span>'); }).join(''); };
  var q = function (role, label, say, k, li, to) {
    if (ANON) return '<div class="yqq ' + role + '"><span class="who">' + label + '</span><blockquote>“' + say + '”</blockquote></div>';   // ?anon 이면 녹음은 숨김
    return '<div class="yqq ' + role + ' nonext" data-k="' + k + '" data-li="' + li + '"' + (to != null ? ' data-to="' + to + '"' : '') + '><span class="who">' + label + '</span><blockquote>' + wrapW('“' + say + '”') + '</blockquote><span class="ear">▶</span></div>';
  };
  // 쓴 것(README, 녹음 없음)
  var w = function (label, say, attr) { return '<div class="w"' + (attr || '') + '><span class="who">' + label + '</span><blockquote>“' + say + '”</blockquote></div>'; };

  var CASE = [
  { sec: '학생 사례', title: '오늘의 주인공 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('오늘의 주인공', 'E반 · yeppi 팀') +
    '<div class="cast">' +
      '<div class="m"><img alt="" src="assets/art/case/dugeun.webp"><b>두근이</b><span>' + (ANON ? 'yeppi 팀 역' : '김민서 · 윤서희 · 정서진 역') + '</span><p>2학년, 진로가 서로 다른 세 사람</p></div>' +
      '<div class="t" data-s="1"><img alt="" src="assets/art/case/chorong.webp"><b>초롱 쌤</b><span>선생님 역</span><p>구술 인터뷰 진행과 평가</p></div>' +
      '<div class="a" data-s="2"><img alt="" src="assets/art/fig_ai.webp"><b>팅커비스</b><span>AI 조교</span><p>인터뷰 받아 적기, 교사가 확인한 조언을 깃허브 이슈로 전달</p></div>' +
    '</div>' +
    '<div class="cq" data-s="3">하루의 활동 패턴만으로 다음 날 수면 부족 여부를 정말 예측할 수 있는가?<small>팀 등록 때 적은 질문 · 10월 19일</small></div>'; },
    notes: '이번에는 세 학생이 함께한 팀의 6주를 따라가 보겠습니다. 실제 학생들의 이야기를 두근이가 대신 연기합니다. 그림은 상상이고, 화면의 말과 목소리는 모두 실제 기록입니다.\n팀의 질문은 하루의 활동 패턴만으로 다음 날 수면 부족을 예측할 수 있느냐였습니다.' },

  { sec: '학생 사례', title: '첫 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('다양한 친구들의 진로를 고려한 주제 선정', '① 팀 구술 · 10월 21일', 't') +
    '<div class="cs yq">' + pic('e2_connect.webp') +
      '<div class="cs-rec">' +
        q('t', '선생님', '이 주제를 고른 이유는 뭐예요?', 'c1', 0) +
        q('s', N('정서진') + ' · 10월 21일', '최대한 맞출 수 있는 부분이 뭘까 생각하다가 … <span class="hl">인체라는 그런 주제가 딱 떠올랐고</span>, 그거에 맞춰서 데이터를 찾았는데…', 'c1', 1) +
        w('팀 README', '각자의 진로(생명과학 · 화학 · 간호 · 춤)를 효과적으로 엮을 수 있는 방법을 고민하며…') +
        w('README · ' + N('김민서') + ' · 진로: 춤', '<span class="hl">춤을 추는 활동이</span> 수면시간과 수면의 질에 어떤 영향을 미치는지 알고 싶었다.') +
      '</div></div>'; },
    notes: '첫 구술은 세 사람이 함께 답하는 팀 구술입니다. 주제를 고른 이유를 묻자, 최대한 맞출 수 있는 부분을 생각하다가 인체라는 주제가 떠올랐고 거기에 맞춰 데이터를 찾았다고 답했습니다.\n(인용을 누르면 그 말의 실제 녹음이 나옵니다. 다시 누르면 멈춤)\n팀 README에는 세 사람의 진로가 생명과학, 화학, 간호, 춤으로 모두 달라 이것을 엮을 방법을 고민했다고 적었습니다. 춤이 진로인 학생은 춤을 추는 활동이 수면시간과 수면의 질에 어떤 영향을 주는지 알고 싶었다고 썼습니다. 데이터는 캐글에 공개된 스마트워치 활동 · 수면 기록입니다.\n같은 날 팅커비스가 다음 단계 가이드를 쓰고 제가 확인해 이슈로 올렸습니다. 수면 시간을 그래프로 그려 보고 수면 부족 기준을 팀원과 정하라는 내용이었고, 두 번째 구술에서 팀은 직접 그린 그래프를 띄워 놓고 답했습니다.' },

  { sec: '학생 사례', title: '두 번째 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('경향을 찾지 못했다는 결과를 그대로 말한 두 번째 구술', '② 팀 구술 · 11월 2일', 't') +
    '<div class="cs yq">' + pic('s7_season.webp') +
      '<div class="cs-rec">' +
        q('t', '선생님', '또 다른 그래프에서 좀 의미 있게 발견된 패턴 있었나요?', 'c2', 0) +
        q('s', '학생', '활동량에 따른 수면 부족 비율이 일관되게 증가하거나 감소하는 그런 <span class="hl">경향을 찾지 못했습니다.</span>', 'c2', 2) +
        q('s', '학생', '선형으로만 볼 수 없는 그런 데이터가 아닌가 … 머신 러닝으로 여러 가지를 다 고려할 수 있는 그런 걸로…', 'c2', 3, 5) +
        q('t', '선생님', '진짜 머신 러닝 했는데 크게 의미가 없으면 약간 주제를 바꿀 수도 있고, 아니면 … 머신 러닝을 했더니 결과가 뭔가 나오더라 … 하면 되게 좋은 결과가 나올 것 같아요.', 'c2', 5, 7) +
      '</div></div>'; },
    notes: '첫 피드백대로 활동량과 수면 부족을 그래프로 그려 본 뒤의 두 번째 구술입니다. 팀은 기대했던 관계가 그래프에 나타나지 않았다고 그대로 말했습니다. 선형으로만 볼 수 없는 데이터일 수 있으니 머신러닝으로 여러 요인을 함께 보겠다고 했습니다.\n저는 머신러닝을 해 보고도 의미가 없으면 주제를 바꿀 수도 있고, 눈에 안 보이던 것이 나오면 그것도 좋은 결과라고 했습니다. 팀은 주제를 바꾸지 않고 머신러닝으로 끝까지 확인했습니다.' },

  { sec: '학생 사례', title: '화이트보드 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('화이트보드를 앞에 두고 모델 원리를 설명한 개인 구술', '③④ 개인 구술 · 11월 16일', 's') +
    (ANON ? '<div class="wbone"><img alt="yeppi 팀 화이트보드" src="assets/case_yeppi/whiteboard.jpg"></div>' :
    '<div class="wbone nonext" data-k="wb"><img alt="yeppi 팀 화이트보드" src="assets/case_yeppi/whiteboard.jpg">' +
      '<div class="sub"><span class="ear">▶</span><span class="who">' + N('김민서') + ' · 11월 16일</span></div></div>'); },
    notes: '③④회차는 한 사람씩 모델을 설명하는 개인 구술입니다. 팀은 질문, 모델 후보 셋, 랜덤 포레스트의 원리와 그림을 화이트보드에 정리해 두었고, 한 학생은 구술 때 이것을 앞에 두고 설명했습니다. 녹음 속 랜덤 포레스트와 하이퍼파라미터의 정의가 화이트보드의 문장과 같습니다.\n(화이트보드를 누르면 실제 녹음과 자막이 나옵니다)' },

  { sec: '학생 사례', title: '개인 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('고른 이유를 자기 말로 설명하지 못한 개인 구술', '③④ 개인 구술 · 11월 13 · 16일', 't') +
    '<div class="cs yq">' + pic('s9_explain.webp') +
      '<div class="cs-rec">' +
        q('t', '선생님', '아까 AUC를 왜 중요하다고 생각했어요? 다른 지표도 있는데.', 'sj', 0, 1) +
        q('s', N('정서진') + ' · 11월 13일', '그 AUC가 가장 종합적으로 뭔가 평가를 하는 거라고 <span class="hl">하길래</span>', 'sj', 3) +
        q('t', '선생님', '하길래가 아니고, 그건 AI가 설명한 거고 ' + (ANON ? '두근이' : '서진이') + '가 이해한 걸 설명해야 돼요.', 'sj', 4) +
        q('s', N('김민서') + ' · 11월 16일', '분류 문제이니까 … 가장 적합하다고 생각한 게 로지스틱 회귀라서 선택했습니다.', 'ms', 1) +
        q('t', '선생님', '베이스라인의 설명은 좀 잘못되긴 했는데…', 'ms', 2) +
      '</div></div>'; },
    notes: '개인 구술에서는 팀 과제라도 각자 자기 말로 설명해야 합니다. 세 사람 모두 베이스라인을 로지스틱 회귀라고 답했지만, 왜 그렇게 정했는지는 설명하지 못했습니다.\n한 학생은 AUC를 왜 중요하게 봤는지 묻자 "가장 종합적이라고 하길래"라고 답했고, 저는 그건 AI가 설명한 것이니 네가 이해한 것을 말해 달라고 했습니다. 다른 학생도 베이스라인 설명이 맞지 않았습니다.\n베이스라인이 무엇이어야 하는지가 남은 숙제였습니다.' },

  { sec: '학생 사례', title: '팅커비스의 조언 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('AI 조교가 던진 세 가지 질문', '팅커비스 이슈 #3 · 11월 25일', 'ai') +
    '<div class="cs yq">' + pic('s4_tinker.webp') +
      '<div class="cs-rec">' +
        '<div class="rec issue"><header>●&nbsp;<b>팅커비스) 구술 인터뷰 종합: 강점과 최종 포스터 가이드</b><span class="k">교사 확인 뒤 게시 · 이슈 #3</span></header><div class="rb">' +
          '<div class="ick"><i class="on"></i><div>… 기준선 모델 대비 균형 정확도가 21% 향상이라고 적혀 있지만 기준선의 균형 정확도 값은 없는데, … <b>21%가 어디서 나왔는지</b> 확인할 수 있을까요?<em class="take" data-s="1">→ 팀: README에 기준선(다수 클래스)과 모델 수치를 한 표에</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>… 아무것도 배우지 않고 찍는 기준이라면 포스터에는 <span class="hl">무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리에 둘까요?</span><em class="take" data-s="1">→ 팀: 베이스라인은 다수 클래스, 로지스틱 회귀는 후보 모델로</em></div></div>' +
          '<div class="ick"><i class="on"></i><div>수면 부족 기준의 기본값이 code/main.py·code/code.py는 360분, code/model_compare.py는 420분이고 … <b>README의 0.54가 몇 분 기준에서 나온 값</b>인지 보는 사람이 알 수 있을까, 기준을 바꾸면 결론도 달라질까요?<em class="take" data-s="1">→ 마지막 구술: "저희가 기준으로 삼은 거는 420분"</em></div></div>' +
        '</div></div>' +
      '</div></div>'; },
    notes: '구술을 모두 마친 뒤 팅커비스가 구술 기록과 저장소를 함께 읽고 질문 세 가지를 썼습니다. 제가 확인해 이슈로 올렸습니다. 답은 주지 않고 질문만 던집니다.\n21%는 어디서 나왔나요? 아무것도 배우지 않고 찍는 기준이라면 무엇이 베이스라인인가요? 기준이 360분인가요, 420분인가요?\n(→) 초록 글씨가 팀이 실제로 바꾼 것입니다. 같은 날 댓글에서는 README의 인사이트 하나가 데이터에 없는 값(최댓값 210분인데 360분 이상)이라는 점도 짚었습니다.' },

  { sec: '학생 사례', title: '방향 전환 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('피드백을 보고 기준선부터 다시 세우기', '팀 저장소 · 11월 27일 → 12월 2일', 's') +
    '<div class="cs yq">' + pic('s8_models.webp') +
      '<div class="cs-rec">' +
        rec('log', 'README.md · 11월 25일', '이전', '<ul><li>기준선 대비 <b>균형 정확도 21% 향상</b> <span class="dim">(기준선 값 없음)</span></li><li>VeryActiveMinutes 360분 이상일 때 오분류 21% 증가 <span class="dim">(데이터에 없는 값)</span></li></ul>') +
        rec('log', 'README.md · 12월 2일', '커밋 23개 뒤', '<ul><li>정확도: 기준선 <b>다수 클래스</b> 0.544 → 랜덤 포레스트 <b>0.619</b> · AUC 0.639</li><li>분할을 20번 바꿔 다시 재면 랜덤 포레스트 평균 정확도 0.545 ± 0.061 · AUC 0.542</li><li><span class="hl">활동 기록만으로는 예측력이 약했다.</span></li></ul>', ' data-s="1"') +
      '</div></div>'; },
    notes: '이슈를 받은 뒤 팀은 11월 27일부터 12월 2일까지 README를 22번, 코드(시각화 앱)를 한 번 고쳤습니다. 모델을 견줄 기준부터 다시 세웠습니다.\n이전에는 기준선 대비 21% 향상이라는, 근거를 알 수 없는 숫자가 있었습니다. (→) 이제는 다수 클래스를 기준선으로 두고 랜덤 포레스트와 나란히 놓았습니다. 분할을 20번 바꿔 다시 재 보니 활동 기록만으로는 예측력이 약하다는 결론이 나왔고, 로지스틱 회귀(0.553)가 오히려 약간 높았다는 것까지 그대로 적었습니다.' },

  { sec: '학생 사례', title: '마지막 구술 · yeppi', case: 'yeppi', html: function () { return '' +
    ttl('베이스라인을 왜 바꿨는지 자기 말로 설명한 마지막 구술', '최종 구술 · 12월 2일', 't') +
    '<div class="cs yq">' + pic('e5_portfolio.webp') +
      '<div class="cs-rec">' +
        q('s', N('정서진') + ' · 이슈 #3을 띄워 놓고', '두 번째 보면은 ‘무엇을 베이스라인으로 소개하고 로지스틱 회귀는 어떤 자리를 둘까요?’라는 게 있는데…', 'fa', 1) +
        q('t', '선생님', '처음에 그거(로지스틱 회귀)를 베이스라인 한 이유는 뭐예요?', 'fb', 0) +
        q('s', N('정서진'), '베이스라인이라는 걸 잘 몰라 가지고 그냥 <span class="hl">비교군이라고만</span> 생각을 했었어서…', 'fb', 1) +
        q('s', N('정서진'), '… 가장 많이 나온 걸 선택하는 다수 클래스라고 생각을 해서 <span class="hl">코드랑 이 내용을 싹 바꿨습니다.</span>', 'fb', 2) +
        q('t', '선생님', '피드백도 두 가지나 봐서, 매우 좋은 발표였습니다.', 'fb', 3) +
      '</div></div>'; },
    notes: '12월 2일 마지막 구술에서 학생은 이슈 #3 화면을 직접 띄워 놓고, 베이스라인을 다수 클래스로 바꾸고 로지스틱 회귀는 후보 모델로 옮겼다고 설명했습니다. 처음에는 베이스라인을 그냥 비교군이라고만 생각했다고도 말했습니다.\n결론도 솔직했습니다. 활동 패턴만으로는 정확히 예측하기 어렵고, 스트레스나 생활 습관 같은 변수가 필요하다고 했습니다.\n첫 구술에서 주제를 고른 이유를 말하던 팀이, 마지막 구술에서는 피드백을 보고 무엇을 왜 바꿨는지까지 자기 말로 설명했습니다.' }
  ];

  var S = window.SLIDES || [], first = -1, rest = [];
  S.forEach(function (s, i) { if (s.sec === '학생 사례') { if (first < 0) first = rest.length; } else rest.push(s); });
  if (first < 0) first = rest.length;
  window.SLIDES = rest.slice(0, first).concat(CASE, rest.slice(first));

  // ── 그 자리에서 듣기: 인용(.yqq)은 그 말만, 화이트보드(.wbone)는 설명 전체와 자막. 다시 누르면 멈춤. 장을 넘기면 멈춤 ──
  // 재생하는 동안 그 인용만 또렷하게(나머지는 흐리게), 녹음에 맞춰 말한 낱말은 진하게, 지금 낱말은 형광펜처럼.
  if (!stage || ANON) return;
  var AU = new Audio(), BLOB = {}, P = null, raf = 0;   // P: { el, k, from, to, T(낱말 시작 초) }
  // 녹음 파일이 없으면(공개 전) 재생 표시를 숨긴다
  var MUTE = false;
  fetch('assets/case_yeppi/audio/c1.m4a', { method: 'HEAD' }).then(function (r) { if (!r.ok) throw 0; }).catch(function () { MUTE = true; stage.classList.add('yq-mute'); });
  function getClip(k) {
    if (!BLOB[k]) BLOB[k] = fetch('assets/case_yeppi/audio/' + k + '.m4a').then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); }).then(function (b) { return URL.createObjectURL(b); });
    return BLOB[k];
  }
  // 화면 낱말(toks)을 클립에서 받아 적은 낱말(CW[k] 가운데 from~to)과 글자 단위로 맞춰, 낱말마다 시작 초를 정한다
  var norm = function (s) { return s.toLowerCase().replace(/[^0-9a-z가-힣]/g, ''); };
  function align(toks, k, from, to) {
    var W = (CW[k] || []).filter(function (w) { return w[1] >= from - 0.4 && w[1] < to + 0.2; });
    var a = [], b = [], i, j;
    toks.forEach(function (t, n) { norm(t).split('').forEach(function (c) { a.push([c, n]); }); });
    W.forEach(function (w, n) { norm(w[0]).split('').forEach(function (c) { b.push([c, n]); }); });
    var n = a.length, m = b.length, D = [];
    for (i = 0; i <= n; i++) D.push(new Uint16Array(m + 1));
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) D[i][j] = a[i][0] === b[j][0] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    var T = toks.map(function () { return null; });
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i][0] === b[j][0]) { if (T[a[i][1]] == null) T[a[i][1]] = W[b[j][1]][1]; i++; j++; }
      else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++;
    }
    // 맞추지 못한 낱말(… 등)은 앞뒤 낱말 사이를 고르게 나눈다
    var prev = from;
    for (i = 0; i < T.length;) {
      if (T[i] != null) { T[i] = Math.max(T[i], prev); prev = T[i]; i++; continue; }
      var e = i; while (e < T.length && T[e] == null) e++;
      var nx = e < T.length ? Math.max(T[e], prev) : to, st = (nx - prev) / (e - i + 1);
      for (j = i; j < e; j++) T[j] = prev + st * (j - i + 1);
      prev = T[e - 1]; i = e;
    }
    return T;
  }
  function karaoke(box, T, t) {
    var ws = box.querySelectorAll('.wd'), c = -1;
    for (var i = 0; i < T.length; i++) if (t + 0.06 >= T[i] && norm(ws[i].textContent)) c = i;   // 쉼표 · … 같은 조각에는 형광펜을 두지 않는다
    if (box._c === c) return; box._c = c;
    ws.forEach(function (w, i) { w.classList.toggle('said', i < c); w.classList.toggle('now', i === c); });
  }
  function subIdle(el) { var s = el.querySelector('.sub'); if (s) s.innerHTML = '<span class="ear">▶</span><span class="who">' + N('김민서') + ' · 11월 16일</span>'; }
  // 한 번 누르면 그 인용부터 같은 장의 인용을 차례로 이어 재생한다(P.chain). 끝난 인용은 또렷하게 남고, 아직 안 나온 인용은 흐리게.
  function stop() {
    AU.pause(); cancelAnimationFrame(raf);
    if (P) {
      (P.chain || [P.el]).forEach(function (el) {
        el.classList.remove('yq-on', 'yq-done'); var e = el.querySelector('.ear'); if (e) e.textContent = '▶';
        el.querySelectorAll('.wd').forEach(function (w) { w.classList.remove('said', 'now'); });
        var bq = el.querySelector('blockquote'); if (bq) bq._c = undefined;
      });
      var r = P.el.closest('.cs-rec'); if (r) r.classList.remove('yq-playing');
      if (P.el.classList.contains('wbone')) subIdle(P.el);
    }
    P = null;
  }
  function load(k, from) {
    var me = P, el = P.el; P.ready = false;
    getClip(k).then(function (url) {
      if (P !== me || P.el !== el) return;
      var go = function () { if (P !== me || P.el !== el) return; try { AU.currentTime = from; } catch (x) {} AU.play().catch(function () {}); P.ready = true; cancelAnimationFrame(raf); tick(); };
      if (AU.src !== url) { AU.src = url; AU.addEventListener('loadedmetadata', go, { once: true }); } else go();
    }).catch(function () { stop(); });
  }
  function startQuote(el) {
    var k = el.dataset.k, C = CLIPS[k], li = +el.dataset.li, to = el.dataset.to != null ? +el.dataset.to : li + 1;
    var from = C.lines[li][3], end = to < C.lines.length ? C.lines[to][3] : C.dur + 1;
    var cont = P.ready && P.k === k && Math.abs(from - P.to) < 0.35 && !AU.paused;   // 같은 클립에서 바로 이어지면 그대로 흘려보낸다
    if (P.el && P.el !== el) { P.el.classList.remove('yq-on'); P.el.classList.add('yq-done'); var pe = P.el.querySelector('.ear'); if (pe) pe.textContent = '▶'; }
    P.el = el; P.k = k; P.from = from; P.to = end; P.T = null;
    el.classList.add('yq-on'); var e = el.querySelector('.ear'); if (e) e.textContent = '❚❚';
    if (!cont) { AU.pause(); load(k, from); }
  }
  function tick() {
    if (!P) return;
    if (!P.ready) { raf = requestAnimationFrame(tick); return; }
    var t = AU.currentTime;
    if (t >= P.to - 0.05 || AU.ended) {
      if (P.chain && P.idx + 1 < P.chain.length) { P.idx++; startQuote(P.chain[P.idx]); if (!P.ready) { raf = requestAnimationFrame(tick); return; } }
      else { stop(); return; }
    }
    if (P.el.classList.contains('wbone')) {
      var L = CLIPS[P.k].lines, on = 0; for (var i = 0; i < L.length; i++) if (t >= L[i][3]) on = i;
      var sub = P.el.querySelector('.sub');
      if (P.on !== on) {
        P.on = on; var l = L[on];
        sub.innerHTML = '<span class="ear">❚❚</span><span class="who' + (l[0] === 't' ? ' t' : '') + '">' + (l[0] === 't' ? '선생님' : N(l[1])) + '</span><span class="tx">' + wrapW('“' + txt(l[2]) + '”') + '</span>';
        sub._c = undefined;
        P.T = align([].map.call(sub.querySelectorAll('.wd'), function (w) { return w.textContent; }), P.k, l[3], on + 1 < L.length ? L[on + 1][3] : CLIPS[P.k].dur);
      }
      karaoke(sub, P.T, t);
    } else {
      var bq = P.el.querySelector('blockquote');
      if (!P.T) P.T = align([].map.call(bq.querySelectorAll('.wd'), function (w) { return w.textContent; }), P.k, P.from, P.to);
      karaoke(bq, P.T, t);
    }
    raf = requestAnimationFrame(tick);
  }
  function play(el) {
    if (MUTE) return;
    if (P && (P.chain || [P.el]).indexOf(el) >= 0) { stop(); return; }   // 재생 중인 줄을 다시 누르면 멈춤
    stop();
    var k = el.dataset.k, C = CLIPS[k]; if (!C) return;
    if (el.classList.contains('wbone')) {
      P = { el: el, k: k, from: C.lines[0][3], to: C.dur + 1, on: -1, T: null, ready: false };
      el.classList.add('yq-on'); load(k, P.from); return;
    }
    var all = [].slice.call(el.closest('.cs-rec').querySelectorAll('.yqq[data-k]'));
    P = { chain: all.slice(all.indexOf(el)), idx: 0, el: null, ready: false };
    P.chain.forEach(function (x) { getClip(x.dataset.k); });   // 이어질 클립을 미리 받아 둔다
    el.closest('.cs-rec').classList.add('yq-playing');
    startQuote(P.chain[0]);
  }
  stage.addEventListener('click', function (e) {
    var x = e.target.closest('.yqq[data-k], .wbone[data-k]'); if (!x) return;
    e.stopPropagation(); play(x);
  });
  // 장이 바뀌면(현재 장 표시가 빠지면) 멈춘다
  new MutationObserver(function () { if (P && !P.el.closest('.slide.cur')) stop(); }).observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });
  window.YQ = { play: play, stop: stop, audio: AU, align: align };
})();
