// =====================================================
// 다크 모드 초기 설정 (화면이 그려지기 전에 실행)
// head에서 defer 없이 실행해 새로고침 때 밝은 화면이 번쩍이는 현상을 막음
// =====================================================

// 즉시 실행 함수: 만들자마자 바로 실행
// 안의 변수가 밖으로 새지 않아 main.js의 같은 이름 변수와 충돌하지 않음
(() => {
  const THEME_KEY = 'theme';

  // 1순위: 사용자가 버튼으로 고른 값 (없으면 null)
  const savedTheme = localStorage.getItem(THEME_KEY);

  // 2순위: 기기의 다크 모드 설정 (보너스 4)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // 저장값이 있으면 그것, 없으면 기기 설정, 그것도 아니면 light
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');

  // html 요소에 data-theme 속성 설정 → CSS 변수가 바뀜
  document.documentElement.setAttribute('data-theme', theme);
})();