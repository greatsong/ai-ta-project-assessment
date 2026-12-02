// ?short : 15분 수업 사례 발표(2026-12, 앞부분은 1학년 정보 VPython 덱)용 짧은 판. 아래 13장만 남긴다. 전체 판(주소에 ?short 없음)은 그대로.
// 장 제목으로 고르므로 장 순서가 바뀌어도 맞게 남는다. ?anon · ?for=info와 함께 써도 된다.
(function () {
  if (!/[?&]short\b/.test(location.search)) return;
  var KEEP = ['두 가지 어려움', '해결의 흐름', '오늘의 주인공', '고민', '첫 구술', '팅커비스의 조언', '두 번째 구술',
              '직접 실험', '자기 말로', '③ 교사 결정', '학생 정보 보호', '다른 교과로', '인사'];
  window.SLIDES = (window.SLIDES || []).filter(function (s) { return KEEP.indexOf(s.title) >= 0 || s.case; });  // ?case=… 로 바꾼 학생 사례 장은 모두 남김
})();
