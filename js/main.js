// =====================================================
// 포트폴리오 메인 스크립트
// 구조: 1. 요소 선택 → 2. 상태 → 3. 렌더링 함수 → 4. 이벤트 연결
// =====================================================


// =====================================================
// [기능 1] 햄버거 메뉴
// 이벤트(클릭) → 상태(isMenuOpen) 변경 → 렌더링(renderMenu)
// =====================================================

// ----- 1. 요소 선택 (한 번 찾아 두고 재사용) -----
const hamburger = document.querySelector('#hamburger');    // ≡ 버튼 (id로 하나)
const navMenu = document.querySelector('#nav-menu');       // 메뉴 목록 ul
const navLinks = document.querySelectorAll('.nav-link');   // 메뉴 링크 4개 (class로 전부)

// ----- 2. 상태: 메뉴가 열렸는지 기억하는 값 -----
// 바뀌어야 하므로 let, 처음에는 닫힘(false)
let isMenuOpen = false;

// ----- 3. 렌더링: 상태를 읽어 화면에 반영 -----
// 화면을 바꾸는 코드는 이 함수 한 곳에만 둠
const renderMenu = () => {
  // 두 번째 값이 true면 class 추가, false면 제거
  navMenu.classList.toggle('active', isMenuOpen);     // 메뉴 보이기/숨기기
  hamburger.classList.toggle('active', isMenuOpen);   // ≡ ↔ X 모양 전환

  // 화면 읽기 프로그램에 현재 상태 알리기 (접근성)
  hamburger.setAttribute('aria-expanded', isMenuOpen);
  hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

// ----- 4. 이벤트 연결 -----
// 햄버거 클릭: 상태를 반대로 뒤집고 다시 그리기
hamburger.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;   // false → true, true → false
  renderMenu();
});

// 메뉴 링크 클릭: 섹션으로 이동하면서 메뉴는 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    isMenuOpen = false;       // toggle이 아니라 "닫힘"으로 확정
    renderMenu();
  });
});
// =====================================================
// [기능 2] 스크롤 인터랙션
// 이벤트(scroll) → 상태(isScrolled, isScrollTopVisible) → 렌더링(renderScroll)
// =====================================================

// ----- 기준값 (README에 명시) -----
const HEADER_SCROLL_POINT = 60;    // 이만큼 내리면 헤더 배경색 표시
const SCROLL_TOP_POINT = 300;      // 이만큼 내리면 맨 위로 버튼 표시

// ----- 1. 요소 선택 -----
const header = document.querySelector('#header');
const scrollTopBtn = document.querySelector('#scroll-top');
// href가 "#"으로 시작하는 모든 링크 (메뉴, 로고, Hero 버튼)
const anchorLinks = document.querySelectorAll('a[href^="#"]');

// ----- 2. 상태 -----
let isScrolled = false;            // 헤더 배경을 보일지
let isScrollTopVisible = false;    // 맨 위로 버튼을 보일지

// ----- 3. 렌더링 -----
const renderScroll = () => {
  header.classList.toggle('scrolled', isScrolled);
  scrollTopBtn.classList.toggle('visible', isScrollTopVisible);
};

// ----- 4. 이벤트: 스크롤할 때마다 상태 다시 계산 -----
const handleScroll = () => {
  // 구조분해 할당: window 객체에서 scrollY 값만 꺼내 변수로 만듦
  const { scrollY } = window;

  // 비교 결과(true/false)를 그대로 상태에 저장
  isScrolled = scrollY >= HEADER_SCROLL_POINT;
  isScrollTopVisible = scrollY >= SCROLL_TOP_POINT;

  renderScroll();
};

window.addEventListener('scroll', handleScroll);
handleScroll();   // 중간 위치에서 새로고침해도 처음부터 맞는 모양으로 시작

// ----- 부드러운 스크롤: 앵커 링크 클릭 -----
anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');      // 예: "#about"
    const target = document.querySelector(targetId); // 이동할 섹션

    if (!target) return;        // 목적지가 없으면 아무것도 하지 않음

    event.preventDefault();     // 기본 동작(순간 이동) 막기
    target.scrollIntoView({ behavior: 'smooth' });   // 부드럽게 이동
  });
});

// ----- 스크롤 탑 버튼 클릭 -----
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// =====================================================
// [기능 3] 스크롤 애니메이션 (Intersection Observer)
// 섹션이 화면에 20% 보이면 .show 추가 → CSS가 떠오르는 효과 처리
// =====================================================

const OBSERVER_THRESHOLD = 0.2;   // 섹션의 20%가 보이면 시작 (README에 명시)

const fadeTargets = document.querySelectorAll('.section');

// 감시자 만들기: 요소가 기준만큼 보이면 콜백 함수 실행
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {               // 화면에 들어왔으면
      entry.target.classList.add('show');     // 나타나게 하고
      observer.unobserve(entry.target);       // 한 번 나타난 섹션은 감시 종료
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

// 각 섹션에 시작 상태(.fade-in)를 붙이고 감시 등록
// JS에서 붙이는 이유: JS가 실패해도 섹션이 투명하게 남지 않게
fadeTargets.forEach((section) => {
  section.classList.add('fade-in');
  observer.observe(section);
});
// =====================================================
// [기능 4] 다크 모드 (+ 보너스 4: 시스템 다크 모드 감지)
// 이벤트(클릭) → 상태(theme) 변경 + 저장 → 렌더링(renderTheme)
// 처음 테마는 theme-init.js가 이미 정해 둠
// =====================================================

const THEME_KEY = 'theme';   // localStorage에 저장할 이름

// ----- 1. 요소 선택 -----
const themeToggle = document.querySelector('#theme-toggle');
// 기기의 다크 모드 설정을 확인하는 미디어 쿼리 (보너스 4)
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

// ----- 2. 상태: theme-init.js가 정해 둔 값을 출발점으로 -----
let theme = document.documentElement.getAttribute('data-theme') || 'light';

// ----- 3. 렌더링 -----
const renderTheme = () => {
  const isDark = theme === 'dark';

  // html에 속성 설정 → 2단계 CSS 변수가 전체 색을 바꿈
  document.documentElement.setAttribute('data-theme', theme);

  // 버튼은 "누르면 갈 곳"을 보여 줌: 다크일 때 ☀️, 라이트일 때 🌙
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  themeToggle.setAttribute('aria-pressed', isDark);
};

// ----- 4. 이벤트: 버튼 클릭 -----
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';   // 반대로 바꾸기
  localStorage.setItem(THEME_KEY, theme);         // 사용자의 선택 저장 (1순위)
  renderTheme();
});

// ----- 4. 이벤트: 기기 설정이 바뀔 때 (보너스 4) -----
// 페이지를 연 채로 휴대폰 다크 모드를 켜거나 끄면 바로 따라감
systemDarkQuery.addEventListener('change', (event) => {
  const hasSavedTheme = localStorage.getItem(THEME_KEY) !== null;
  if (hasSavedTheme) return;   // 사용자가 직접 고른 적 있으면 그 선택 우선

  theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

// ----- 시작: 버튼 아이콘을 현재 테마에 맞춤 -----
renderTheme();