# 모두가치 포트폴리오

> 코디세이 2과정 1-1 미션 · 순수 HTML / CSS / JavaScript로 만든 반응형 포트폴리오 웹사이트
> 외부 라이브러리·프레임워크 없이 "이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현했습니다.

- 🌐 **배포 URL**: https://modugachi.github.io/portfolio/
- 📂 **저장소**: https://github.com/modugachi/portfolio

---

## 1. 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark-mode.png) |

| 모바일 메뉴 | API 에러 상태 | PWA 설치 |
|---|---|---|
| ![햄버거 메뉴를 연 모바일 화면](screenshots/mobile-menu.png) | ![프로젝트를 불러올 수 없을 때의 에러 화면](screenshots/error-state.png) | ![휴대폰 홈 화면에 설치된 앱 아이콘](screenshots/pwa-install.png) |

---

## 2. 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 768px(태블릿)·1024px(데스크톱) 브레이크포인트 |
| 햄버거 메뉴 | 모바일에서 ≡ 버튼으로 메뉴 열기·닫기, 메뉴 클릭 시 자동 닫힘 |
| 부드러운 스크롤 | 메뉴·버튼 클릭 시 해당 섹션으로 부드럽게 이동 |
| 네비게이션 배경 변경 | 스크롤 60px 이상에서 헤더 배경색·그림자 표시 |
| 스크롤 탑 버튼 | 스크롤 300px 이상에서 표시, 클릭 시 맨 위로 |
| 스크롤 애니메이션 | 섹션이 20% 보이면 아래에서 떠오르며 등장 (Intersection Observer) |
| 다크 모드 | 토글 + localStorage 저장, (보너스) 기기 다크 모드 설정 자동 감지 |
| GitHub 프로젝트 | GitHub API로 저장소 카드 렌더링, 로딩·성공·빈·에러 상태 표시 |
| 언어별 필터 (보너스) | 저장소 언어 버튼으로 카드 필터링 |
| 문의 폼 | 필수값·이메일 형식 검증, 필드별 에러 메시지, (보너스) Formspree 실제 전송 |
| 타이핑 효과 (보너스) | Hero 소개 문구가 한 글자씩 써지고 지워지며 순환 |
| PWA (추가) | 전용 아이콘, 홈 화면 설치, 오프라인 첫 화면 |

---

## 3. 사용 기술

- **HTML5**: 시맨틱 마크업 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3**: CSS 변수, Flexbox, Grid, 미디어 쿼리, transition·animation
- **JavaScript (ES6+)**: `const`/`let`, 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`, `fetch` + `async/await`
- **외부 서비스**: GitHub REST API, Formspree
- **PWA**: Web App Manifest, Service Worker
- **사용하지 않은 것**: React, jQuery, Bootstrap, Tailwind 등 외부 라이브러리 (Google Fonts만 사용)
- **개발 환경**: Windows + WSL(Ubuntu), VS Code, Live Server, Git/GitHub

---

## 4. 실행 방법

```bash
git clone https://github.com/modugachi/portfolio.git
cd portfolio
code .
```

VS Code에서 `index.html`을 열고 오른쪽 아래 **Go Live**(Live Server)를 누르면 `http://127.0.0.1:5500`에서 실행됩니다.

---

## 5. 폴더 구조

```
portfolio/
├── index.html          # 메인 페이지
├── manifest.json       # PWA 앱 정보 (이름, 아이콘, 실행 방식)
├── sw.js               # 서비스 워커 (오프라인 캐시)
├── css/
│   └── style.css       # 전체 스타일 (CSS 변수, 레이아웃, 반응형)
├── js/
│   ├── theme-init.js   # 다크 모드 초기 설정 (head에서 먼저 실행)
│   └── main.js         # 모든 인터랙션
├── images/
│   ├── profile.jpg
│   └── icons/          # PWA·파비콘 아이콘 5종
├── screenshots/        # README용 스크린샷
└── README.md
```

---

## 6. HTML 구조 설계 기준

| 태그 | 사용한 곳 | 선택 이유 |
|---|---|---|
| `header` | 로고·메뉴·버튼 | 사이트 머리글 |
| `nav` | 섹션 이동 메뉴 | 사이트 내 이동 링크 모음 |
| `main` | 본문 전체 | 핵심 내용, 한 페이지에 하나 |
| `section` | Hero, About, Skills, Projects, Contact | 제목(h2)을 가진 주제별 묶음 |
| `article` | 프로젝트 카드 | 떼어 내도 의미가 통하는 독립 콘텐츠 |
| `footer` | 저작권·소셜 링크 | 사이트 바닥글 |

- 제목 순서: h1(페이지 1개) → h2(섹션) → h3(카드)
- `class`는 CSS 스타일용, `id`는 JS 조작과 앵커 이동용으로 구분
- 모든 이미지에 의미 있는 `alt`, 모든 입력 필드에 `label for` ↔ `id` 연결
- Projects는 필터 / 상태 메시지 / 카드 목록 영역을 분리해 JS가 상태에 따라 채우도록 설계

---

## 7. CSS 설계 기준

- 색상·폰트·간격을 `:root`의 CSS 변수로 한곳에서 관리
- 색상은 역할 이름으로 정의 (`--color-bg`, `--color-text`, `--color-primary` 등)
- 다크 모드는 `[data-theme="dark"]`에서 색상·그림자 변수만 다시 정의
- 글자 크기는 `rem` 단위 (사용자 글자 크기 설정을 따름)
- 움직임 줄이기 설정(`prefers-reduced-motion`) 사용자는 애니메이션 없이 표시

### 레이아웃 및 반응형

| 영역 | 방식 | 선택 이유 |
|---|---|---|
| 헤더 | Flexbox (`space-between`) | 로고와 메뉴를 한 줄 양 끝에 배치 |
| Hero, About, Skills, 폼, 푸터 | Flexbox | 한 방향 나열 |
| 프로젝트 카드 | Grid (`repeat(auto-fit, minmax(280px, 1fr))`) | 화면 폭에 따라 열 수가 자동으로 바뀜 |

- **Flexbox vs Grid**: 한 방향으로 늘어놓으면 Flexbox, 행과 열을 함께 맞춰야 하면 Grid
- 모바일 퍼스트: 기본 스타일은 모바일, `min-width` 미디어 쿼리로 확장
- 768px: 메뉴 표시·햄버거 숨김·About 좌우 배치 / 1024px: 글자·간격 확대

---

## 8. 상태 → 렌더링 흐름

모든 기능을 같은 구조로 작성했습니다. **이벤트 함수는 상태만 바꾸고, 화면 변경은 `render...()` 함수 한 곳에서 처리**합니다.

| 기능 | 이벤트 | 상태 | 화면 변화 |
|---|---|---|---|
| 햄버거 메뉴 | ≡ 클릭 / 메뉴 링크 클릭 | `isMenuOpen` | `.active`로 메뉴 표시, ≡↔X, `aria-expanded` 갱신 |
| 헤더 배경 | 스크롤 | `isScrolled` (scrollY ≥ 60) | `.scrolled`로 배경색·그림자 |
| 맨 위로 버튼 | 스크롤 / 클릭 | `isScrollTopVisible` (scrollY ≥ 300) | `.visible`로 버튼 표시 |
| 다크 모드 | 토글 클릭 / 기기 설정 변경 | `theme` + localStorage | `<html data-theme>` 변경 → 전체 색 전환 |
| 문의 폼 | 입력 / 제출 | `formErrors`, `isSubmitting`, `submitStatus` | 에러 문구·빨간 테두리, 전송 중 버튼 비활성화, 결과 메시지 |
| GitHub 프로젝트 | 페이지 로드 / 다시 시도 | `projectState`, `repos` | 스피너, 카드, 빈 상태, 에러 + 재시도 |
| 언어 필터 (보너스) | 필터 버튼 클릭 | `selectedLanguage` | `filter()`로 해당 언어 카드만 렌더링 |
| 타이핑 효과 (보너스) | 타이머 (`setTimeout`) | `phraseIndex`, `charIndex`, `isDeleting` | 소개 문구 한 글자씩 표시·삭제 |
| 앱 설치 버튼 | `beforeinstallprompt` / 클릭 | `canInstall` | 설치 가능할 때만 버튼 표시 |

---

## 9. 인터랙션 기준값

| 기능 | 기준값 | 설명 |
|---|---|---|
| 네비게이션 배경 변경 | **60px** | 스크롤 60px 이상에서 헤더 배경색·그림자 표시 |
| 스크롤 탑 버튼 | **300px** | 스크롤 300px 이상에서 버튼 표시 |
| 스크롤 애니메이션 | **threshold 0.2** | 섹션의 20%가 화면에 보이면 나타남 |
| 타이핑 효과 | 쓰기 100ms / 지우기 50ms / 멈춤 2000ms | 동작 줄이기 설정 시 효과 없이 표시 |
| 브레이크포인트 | 768px / 1024px | 태블릿 / 데스크톱 |

---

## 10. 기능별 동작 규칙

### 다크 모드
- 우선순위: ① localStorage에 저장된 사용자 선택 → ② 기기 설정(`prefers-color-scheme`, 보너스) → ③ 라이트
- localStorage key: `theme` (`light` / `dark`)
- `js/theme-init.js`를 head에서 defer 없이 먼저 실행해 새로고침 시 밝은 화면이 번쩍이는 현상 방지

### 문의 폼 검증

| 필드 | 규칙 | 에러 메시지 |
|---|---|---|
| 이름 | 필수 (공백만 입력 불가) | 이름을 입력해 주세요. |
| 이메일 | 필수 + 형식 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | 이메일을 입력해 주세요. / 이메일 형식이 올바르지 않습니다. |
| 메시지 | 필수 (공백만 입력 불가) | 메시지를 입력해 주세요. |

- 제출 시 `event.preventDefault()` → 전체 검사 → 실패하면 첫 오류 필드로 포커스 이동
- 오류가 난 필드는 입력할 때마다 다시 검사해 고치는 즉시 메시지 제거
- 전송 중 버튼 비활성화로 중복 전송 방지, (보너스) Formspree로 실제 이메일 전송

### GitHub API 연동
- 엔드포인트: `https://api.github.com/users/modugachi/repos?sort=updated&per_page=100`
- `fetch` + `async/await` + `try/catch`, 포크 저장소는 `filter`로 제외, `map`으로 카드 HTML 생성

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너 + "프로젝트를 불러오는 중..." |
| 성공 | 저장소 카드 목록 + 언어 필터 버튼 |
| 빈 상태 | "표시할 프로젝트가 없습니다." |
| 에러 | "프로젝트를 불러올 수 없습니다." + 원인 안내 + 다시 시도 버튼 |

- 레이트 리밋(인증 없이 시간당 60회) 초과 시 403/429 응답을 에러 상태로 표시
- 외부 데이터는 `escapeHTML()`로 특수문자를 바꾼 뒤 `innerHTML`에 넣어 XSS 방지

### PWA (설치형 웹앱)
- `manifest.json`: 앱 이름 "모두가치", `display: standalone`, 아이콘 3종(192, 512, maskable)
- `sw.js`: 네트워크 우선 전략 — 온라인이면 최신 파일, 오프라인이면 캐시된 파일 (외부 API 요청 제외)
- 설치 가능 시 헤더에 "앱 설치" 버튼 표시 (안드로이드 크롬: ⋮ → 설치 및 바로가기 만들기)

---

## 11. 배포

- GitHub Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`
- `main` 브랜치에 push하면 자동 재배포
- 모든 파일 경로를 상대 경로로 작성해 `/portfolio/` 하위 주소에서도 정상 동작

---

## 12. 트러블슈팅

| 증상 | 원인 | 확인 방법 | 해결 |
|---|---|---|---|
| 프로필 사진이 안 보임 | `profile.jpg.png` 확장자 중복 (윈도우가 확장자를 숨김) | VS Code 탐색기에서 파일명 확인 | 파일명과 HTML·sw.js 경로 일치 |
| Projects에 "사용자를 찾을 수 없습니다" | GitHub 아이디 철자 오류 | 에러 화면의 안내 문구 (404 처리 동작 확인) | `sed`로 아이디 일괄 수정 |
| 휴대폰에만 옛 화면 | GitHub Pages 캐시(약 10분) | 시크릿 탭에서는 정상 | 대기 또는 사이트 데이터 삭제 |
| 앱 설치 불가, 회색 기본 아이콘 | `mainfest.json` 파일명 오타 | `manifest.json` 주소를 직접 열어 404 확인 | `git mv`로 파일명 수정 |
| 아이콘 failed to load | 아이콘이 `images/icons/`가 아닌 `images/`에 위치 | 개발자도구 Application → Manifest 경고 | `git mv`로 폴더 이동 |

> 배운 점: 브라우저는 파일 이름이 아니라 **HTML·manifest·JS에 적힌 경로**를 따라갑니다. 배포 문제의 대부분은 "적힌 경로"와 "실제 파일 위치·이름"이 어긋난 것이었고, 개발자도구 → 주소 직접 열기 → `git ls-files` 순서로 원인을 찾았습니다.

---

## 13. 과제 목표 점검

| 목표 | 이 프로젝트에서의 답 |
|---|---|
| 시맨틱 태그를 왜 쓰는가 | 태그 이름만으로 역할이 드러나 사람·검색엔진·화면 읽기 프로그램이 구조를 이해함 (6장) |
| Flexbox와 Grid의 차이 | 한 방향 나열은 Flex(헤더, 버튼), 행·열 배치는 Grid(프로젝트 카드) (7장) |
| querySelector → addEventListener 흐름 | 요소를 id·class로 찾아 const에 담고, 이벤트에 화살표 함수를 연결 (HTML onclick 미사용) |
| 화살표 함수·구조분해·map/filter | 이벤트 함수, `const { scrollY } = window`, 저장소 → 카드 변환(map), 포크·언어 걸러내기(filter) |
| fetch/async/await와 상태 UI | GitHub API 호출 중 loading → success / empty / error를 각각 다른 화면으로 표현 (10장) |
| 이벤트 → 상태 → DOM 업데이트 | 9가지 기능 모두 상태 변수 + render 함수 구조로 작성 (8장) |

---

## 14. 요구사항 체크리스트

- [x] 폴더 구조 분리 (`index.html`, `css/`, `js/`, `images/`), 외부 CSS·JS 연결, Live Server
- [x] 시맨틱 태그, 6개 섹션, 앵커 네비게이션, 이미지 alt, label for-id
- [x] CSS 변수(`:root`) + 다크 모드 변수(`[data-theme="dark"]`)
- [x] 네비 Flexbox, 카드 Grid(`auto-fit`, `minmax`), 모바일 퍼스트, 768px·1024px
- [x] hover + transition, 카드 box-shadow
- [x] `defer`, `const`/`let`만 사용, `addEventListener`만 사용, 인라인 스타일 없음
- [x] 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑(300px), 네비 배경(60px), 다크 모드 + localStorage, 스크롤 애니메이션(0.2)
- [x] 폼: 필수값·이메일 검증, 필드 근처 에러, `preventDefault`, 성공 메시지
- [x] ES6+: 화살표 함수, 템플릿 리터럴, 구조분해 할당, map·filter·forEach
- [x] GitHub API: fetch + async/await + try/catch, 로딩·성공·에러(재시도)·빈 상태, 403 처리
- [x] 상태 → 렌더링 흐름 3가지 이상 (9가지)
- [x] GitHub Pages 배포, README(설명·기술·URL·스크린샷)
- [x] 보너스 1 언어별 필터 / 보너스 2 타이핑 효과 / 보너스 3 Formspree / 보너스 4 시스템 다크 모드 감지
- [x] 추가: PWA 설치 (전용 아이콘, manifest, 서비스 워커)