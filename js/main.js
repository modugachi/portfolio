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
// =====================================================
// [기능 5] 문의 폼 유효성 검사 (+ 보너스 3: Formspree 실제 전송)
// 이벤트(input, submit) → 상태(formErrors, isSubmitting, submitStatus) → 렌더링(renderForm)
// =====================================================

// ----- 기준값 -----
// Formspree에서 받은 주소로 바꾸면 실제 전송 (바꾸기 전에는 연습 모드)
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/moewkqgo';
// 이메일 모양: 글자@글자.글자 (공백·@ 제외)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ----- 1. 요소 선택 -----
const contactForm = document.querySelector('#contact-form');
const submitBtn = document.querySelector('#submit-btn');
const formMessage = document.querySelector('#form-success');
const fieldNames = ['name', 'email', 'message'];   // 검사할 칸의 name 목록

// ----- 2. 상태 -----
let formErrors = { name: '', email: '', message: '' };   // 빈 문자열 = 에러 없음
let isSubmitting = false;                               // 전송 중인지
let submitStatus = 'idle';                              // 'idle' | 'success' | 'error'

// 전송 결과별 안내 문구
const statusMessages = {
  idle: '',
  success: '메시지가 전송되었습니다. 감사합니다!',
  error: '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
};

// ----- 검사 규칙: 에러 문장을 돌려주고, 문제없으면 빈 문자열 -----
const validateField = (fieldName, value) => {
  const trimmed = value.trim();   // 앞뒤 공백 제거 (스페이스만 친 것도 빈 값)

  if (fieldName === 'name' && trimmed === '') {
    return '이름을 입력해 주세요.';
  }

  if (fieldName === 'email') {
    if (trimmed === '') return '이메일을 입력해 주세요.';
    if (!EMAIL_PATTERN.test(trimmed)) return '이메일 형식이 올바르지 않습니다. (예: name@example.com)';
  }

  if (fieldName === 'message' && trimmed === '') {
    return '메시지를 입력해 주세요.';
  }

  return '';   // 통과
};

// ----- 3. 렌더링: 세 상태를 읽어 화면에 반영 -----
const renderForm = () => {
  // 칸마다 에러 문구, 빨간 테두리, 접근성 속성
  fieldNames.forEach((fieldName) => {
    const input = contactForm.elements[fieldName];                     // name으로 입력칸 찾기
    const errorEl = document.querySelector(`#${fieldName}-error`);     // 템플릿 리터럴
    const hasError = formErrors[fieldName] !== '';

    errorEl.textContent = formErrors[fieldName];
    input.classList.toggle('input-error', hasError);
    input.setAttribute('aria-invalid', hasError);
  });

  // 전송 중이면 버튼 잠그기
  submitBtn.disabled = isSubmitting;
  submitBtn.textContent = isSubmitting ? '보내는 중...' : '보내기';

  // 전송 결과 메시지
  formMessage.textContent = statusMessages[submitStatus];
  formMessage.classList.toggle('is-error', submitStatus === 'error');
};

// ----- 4-1. input 이벤트: 에러가 난 칸만 실시간 재검사 -----
// 이벤트 위임: 세 칸의 입력 이벤트를 부모인 폼 하나에서 처리
contactForm.addEventListener('input', (event) => {
  const { name, value } = event.target;   // 구조분해 할당: 입력한 칸의 이름과 값

  if (!fieldNames.includes(name)) return;  // 검사 대상이 아니면 무시
  if (formErrors[name] === '') return;     // 에러 없는 칸은 쓰는 중에 검사하지 않음

  formErrors[name] = validateField(name, value);
  submitStatus = 'idle';                   // 이전 성공·실패 메시지 지우기
  renderForm();
});

// ----- Formspree로 전송 (보너스 3) -----
const sendToFormspree = async (formData) => {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },   // 페이지 이동 대신 JSON으로 결과 받기
  });

  if (!response.ok) {
    throw new Error(`전송 실패: ${response.status}`);   // catch로 넘어감
  }
};

// ----- 4-2. submit 이벤트: 전체 검사 → 통과하면 전송 -----
contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();   // 기본 동작(새로고침하며 전송) 막기

  // 세 칸 모두 검사해 상태에 저장
  fieldNames.forEach((fieldName) => {
    formErrors[fieldName] = validateField(fieldName, contactForm.elements[fieldName].value);
  });

  // 처음으로 틀린 칸 찾기 (없으면 undefined)
  const firstErrorField = fieldNames.find((fieldName) => formErrors[fieldName] !== '');

  if (firstErrorField) {
    submitStatus = 'idle';
    renderForm();
    contactForm.elements[firstErrorField].focus();   // 틀린 칸으로 커서 이동
    return;                                          // 전송하지 않고 끝
  }

  // 검사 통과 → 전송 시작
  isSubmitting = true;
  submitStatus = 'idle';
  renderForm();

  try {
    if (FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID')) {
      // 연습 모드: 0.8초 기다리는 흉내만 냄 (Formspree 연결 전)
      await new Promise((resolve) => setTimeout(resolve, 800));
    } else {
      await sendToFormspree(new FormData(contactForm));
    }
    submitStatus = 'success';
    contactForm.reset();        // 입력칸 비우기
  } catch (error) {
    console.error(error);       // 개발자용 기록
    submitStatus = 'error';
  } finally {
    isSubmitting = false;       // 성공이든 실패든 버튼 다시 풀기
    renderForm();
  }
});
// =====================================================
// [기능 6] GitHub 프로젝트 (+ 보너스 1: 언어별 필터)
// API 호출 → 상태(loading/success/empty/error) → 렌더링(renderProjects)
// 필터 클릭 → 상태(selectedLanguage) → 렌더링
// =====================================================

// ----- 기준값 -----
const GITHUB_USERNAME = 'moddugachi';
// 템플릿 리터럴로 주소 조립: 최근 수정순, 한 번에 최대 100개
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

// ----- 1. 요소 선택 (1단계에서 만든 세 상자) -----
const projectFilters = document.querySelector('#project-filters');   // 필터 버튼 자리
const projectStatus = document.querySelector('#project-status');     // 로딩·에러·빈 상태 자리
const projectList = document.querySelector('#project-list');         // 카드 목록 자리

// ----- 2. 상태 -----
let repos = [];                  // GitHub에서 받은 저장소 목록
let projectState = 'idle';       // 'loading' | 'success' | 'empty' | 'error'
let errorMessage = '';           // 에러 이유
let selectedLanguage = 'all';    // 선택한 언어 (보너스 1)

// ----- 도우미 함수 -----
// 외부 글자에 <, > 같은 기호가 있어도 코드로 실행되지 않고 글자로만 보이게 바꿈 (XSS 방지)
const escapeHTML = (text) =>
  text.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));

// 언어가 없는 저장소는 '기타'로 묶음
const getLanguage = (repo) => repo.language || '기타';

// 저장소 하나 → 카드 HTML 문자열
// 매개변수 자리에서 구조분해 할당, '원래이름: 새이름'으로 짧게 바꿈
const createProjectCard = ({
  name,
  description,
  language,
  stargazers_count: stars,
  html_url: url,
  updated_at: updatedAt,
}) => {
  const updatedDate = new Date(updatedAt).toLocaleDateString('ko-KR');   // 2026. 12. 20.

  return `
    <article class="project-card">
      <h3 class="project-name">${escapeHTML(name)}</h3>
      <p class="project-desc">${description ? escapeHTML(description) : '설명이 없습니다.'}</p>
      <ul class="project-meta">
        <li class="project-language">${language ? escapeHTML(language) : '기타'}</li>
        <li>⭐ ${stars}</li>
        <li>${updatedDate} 업데이트</li>
      </ul>
      <a href="${url}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub에서 보기 →</a>
    </article>
  `;
};

// ----- 3. 렌더링: 상태를 읽어 세 상자를 채움 -----
const renderProjects = () => {
  // (1) 상태 영역: 상태 하나에 화면 하나
  if (projectState === 'loading') {
    projectStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>프로젝트를 불러오는 중...</p>
    `;
  } else if (projectState === 'error') {
    projectStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <p class="status-detail">${errorMessage}</p>
      <button type="button" class="btn btn-secondary retry-btn">다시 시도</button>
    `;
  } else if (projectState === 'empty') {
    projectStatus.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
  } else {
    projectStatus.innerHTML = '';   // success: 메시지 없음
  }

  // 성공이 아니면 필터와 카드는 비우고 끝
  if (projectState !== 'success') {
    projectFilters.innerHTML = '';
    projectList.innerHTML = '';
    return;
  }

  // (2) 필터 버튼 (보너스 1)
  // map으로 언어만 뽑고 → Set으로 중복 제거 → ...로 다시 배열로
  const languages = ['all', ...new Set(repos.map(getLanguage))];

  projectFilters.innerHTML = languages
    .map((lang) => {
      const isActive = lang === selectedLanguage;
      const label = lang === 'all' ? '전체' : lang;
      return `
        <button type="button"
                class="filter-btn${isActive ? ' active' : ''}"
                data-language="${escapeHTML(lang)}"
                aria-pressed="${isActive}">${escapeHTML(label)}</button>
      `;
    })
    .join('');

  // (3) 카드 목록: 선택한 언어만 filter → map으로 카드 HTML → join으로 이어 붙이기
  const visibleRepos = selectedLanguage === 'all'
    ? repos
    : repos.filter((repo) => getLanguage(repo) === selectedLanguage);

  projectList.innerHTML = visibleRepos.map(createProjectCard).join('');
};

// ----- 4. API 호출: 비동기 -----
const fetchRepos = async () => {
  // 요청 시작 → 로딩 화면
  projectState = 'loading';
  renderProjects();

  try {
    const response = await fetch(GITHUB_API_URL);   // 응답이 올 때까지 기다림

    // 실패 이유별 안내 (throw하면 catch로 이동)
    if (response.status === 403 || response.status === 429) {
      throw new Error('GitHub 요청 한도(시간당 60회)를 넘었습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (response.status === 404) {
      throw new Error(`GitHub 사용자 "${GITHUB_USERNAME}"을(를) 찾을 수 없습니다.`);
    }
    if (!response.ok) {
      throw new Error(`요청에 실패했습니다. (상태 코드 ${response.status})`);
    }

    const data = await response.json();             // JSON 글자 → JS 배열

    repos = data.filter((repo) => !repo.fork);       // 남의 저장소를 복사한 포크는 제외
    projectState = repos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error(error);                            // 개발자용 기록
    // 인터넷이 끊기면 브라우저가 'Failed to fetch'라는 에러를 줌
    errorMessage = error.message === 'Failed to fetch'
      ? '인터넷 연결을 확인해 주세요.'
      : error.message;
    projectState = 'error';
  }

  renderProjects();   // 결과 상태로 다시 그리기
};

// ----- 4. 이벤트 -----
// 필터 클릭 (이벤트 위임: 버튼은 JS가 나중에 만들어서, 처음부터 있는 부모에 연결)
projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;                               // 버튼 사이 빈 곳 클릭은 무시

  selectedLanguage = button.dataset.language;        // data-language 값 읽기
  renderProjects();
});

// 다시 시도 클릭 (이것도 나중에 생기는 버튼이라 이벤트 위임)
projectStatus.addEventListener('click', (event) => {
  if (event.target.closest('.retry-btn')) {
    fetchRepos();
  }
});

// ----- 시작: 페이지가 열리면 바로 불러오기 -----
fetchRepos();
// =====================================================
// [기능 7] 타이핑 효과 (보너스 2)
// 타이머(setTimeout) → 상태(phraseIndex, charIndex, isDeleting) → 렌더링(renderTyping)
// =====================================================

// ----- 기준값 (밀리초, 1000 = 1초) -----
const TYPING_SPEED = 100;          // 한 글자 쓰는 간격
const DELETING_SPEED = 50;         // 한 글자 지우는 간격
const PAUSE_AFTER_TYPING = 2000;   // 다 쓴 뒤 읽을 시간
const PAUSE_BEFORE_NEXT = 500;     // 다 지운 뒤 다음 문장까지 쉬는 시간

// ----- 1. 요소 선택 -----
const typingText = document.querySelector('#typing-text');

// 보여 줄 문장 목록: 첫 문장은 HTML에 적어 둔 소개 문구를 그대로 사용
// 2, 3번째 문장은 원하는 내용으로 바꾸거나 지워도 됨
const typingPhrases = [
  typingText.textContent.trim(),
  'HTML · CSS · JavaScript를 배우고 있습니다',
  '사람의 삶을 더 낫게 만드는 앱을 꿈꿉니다',
];

// ----- 2. 상태 -----
let phraseIndex = 0;      // 몇 번째 문장인지
let charIndex = 0;        // 몇 글자까지 보여 줄지
let isDeleting = false;   // 지우는 중인지

// ----- 3. 렌더링: 현재 문장의 앞에서부터 charIndex 글자까지만 표시 -----
const renderTyping = () => {
  typingText.textContent = typingPhrases[phraseIndex].slice(0, charIndex);
};

// ----- 4. 타이머가 이벤트 역할: 한 단계 진행 후 다음 단계를 예약 -----
const typeStep = () => {
  const currentPhrase = typingPhrases[phraseIndex];

  // 쓰는 중이면 +1, 지우는 중이면 -1
  charIndex += isDeleting ? -1 : 1;
  renderTyping();

  let delay = isDeleting ? DELETING_SPEED : TYPING_SPEED;

  if (!isDeleting && charIndex === currentPhrase.length) {
    // 다 썼으면 잠시 멈췄다가 지우기 시작
    isDeleting = true;
    delay = PAUSE_AFTER_TYPING;
  } else if (isDeleting && charIndex === 0) {
    // 다 지웠으면 다음 문장으로 (마지막 다음은 0번으로 돌아감)
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    delay = PAUSE_BEFORE_NEXT;
  }

  setTimeout(typeStep, delay);   // 다음 단계 예약
};

// ----- 시작 -----
// "동작 줄이기"를 켠 사용자는 효과 없이 첫 문장을 그대로 보여 줌
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  renderTyping();                          // charIndex 0 → 빈 상태에서 시작
  setTimeout(typeStep, PAUSE_BEFORE_NEXT);
}
// =====================================================
// [기능 8] PWA: 서비스 워커 등록 + 설치 버튼
// 이벤트(beforeinstallprompt) → 상태(canInstall) → 렌더링(renderInstall)
// =====================================================

// ----- 서비스 워커 등록 (지원하는 브라우저에서만) -----
if ('serviceWorker' in navigator) {
  // 첫 화면을 다 그린 뒤 등록해 처음 열리는 속도에 영향 없게
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./sw.js');
      console.log('서비스 워커 등록 완료');
    } catch (error) {
      console.error('서비스 워커 등록 실패:', error);
    }
  });
}

// ----- 설치 버튼 -----
const installBtn = document.querySelector('#install-btn');

let canInstall = false;            // 설치 가능한지
let installPromptEvent = null;     // 브라우저가 준 설치 신호를 보관

const renderInstall = () => {
  installBtn.hidden = !canInstall;
};

// 설치 조건이 갖춰지면 브라우저가 보내는 신호
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();          // 브라우저 기본 안내 대신 우리 버튼 사용
  installPromptEvent = event;      // 나중에 쓰려고 보관
  canInstall = true;
  renderInstall();
});

// 설치 버튼 클릭 → 설치 창 띄우기
installBtn.addEventListener('click', async () => {
  if (!installPromptEvent) return;

  installPromptEvent.prompt();                          // 설치 창
  const { outcome } = await installPromptEvent.userChoice;   // accepted 또는 dismissed
  console.log(`설치 선택: ${outcome}`);

  installPromptEvent = null;       // 신호는 한 번만 쓸 수 있음
  canInstall = false;
  renderInstall();
});

// 설치가 끝나면 버튼 숨김
window.addEventListener('appinstalled', () => {
  installPromptEvent = null;
  canInstall = false;
  renderInstall();
});