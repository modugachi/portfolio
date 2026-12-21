# 반응형 포트폴리오 웹사이트

코디세이 2과정 1-1 미션: 순수 HTML/CSS/JavaScript로 만든 반응형 포트폴리오

## 폴더 구조
```
portfolio/
├── index.html      # 메인 페이지
├── css/style.css   # 스타일시트
├── js/main.js      # JavaScript
├── images/         # 이미지 파일
└── README.md
```

## 개발 환경
- Windows + WSL(Ubuntu), VS Code, Live Server
- 외부 라이브러리 없이 순수 HTML/CSS/JS

## CSS 설계 기준
- 색상·폰트·간격을 `:root`의 CSS 변수로 한곳에서 관리
- 색상은 역할 이름으로 정의 (`--color-bg`, `--color-text`, `--color-primary` 등)
- 다크 모드는 `[data-theme="dark"]`에서 색상·그림자 변수만 다시 정의
  → JS는 `<html>`의 `data-theme` 속성만 바꾸고, 화면 변화는 CSS 변수가 처리
- 글자 크기는 `rem` 단위 (사용자 글자 크기 설정을 따름)
- 글꼴: Google Fonts Noto Sans KR

## 레이아웃 및 반응형
| 영역 | 방식 | 선택 이유 |
|---|---|---|
| 헤더 | Flexbox (`space-between`) | 로고와 메뉴를 한 줄 양 끝에 배치 |
| Hero, About, Skills, 폼, 푸터 | Flexbox | 한 방향 나열 |
| 프로젝트 카드 | Grid (`repeat(auto-fit, minmax(280px, 1fr))`) | 화면 폭에 따라 열 수가 자동으로 바뀜 |

- 모바일 퍼스트: 기본 스타일은 모바일, `min-width` 미디어 쿼리로 확장
- 브레이크포인트: 768px(태블릿: 메뉴 표시·햄버거 숨김·About 좌우 배치), 1024px(데스크톱: 글자·간격 확대)
- 버튼·카드·배지에 hover + transition, 카드에 box-shadow

## 상태 → 렌더링 흐름
| 기능 | 이벤트 | 상태 | 화면 변화 |
|---|---|---|---|
| 햄버거 메뉴 | ≡ 버튼 클릭 / 메뉴 링크 클릭 | `isMenuOpen` (true/false) | `.active` 추가·제거로 메뉴 표시, ≡↔X 전환, `aria-expanded` 갱신 |
| 헤더 배경 | 스크롤 | `isScrolled` (scrollY ≥ 60) | `.scrolled` 추가·제거로 배경색·그림자 표시 |
| 맨 위로 버튼 | 스크롤 / 버튼 클릭 | `isScrollTopVisible` (scrollY ≥ 300) | `.visible` 추가·제거로 버튼 표시 |
| 다크 모드 | 토글 버튼 클릭 / 기기 설정 변경 | `theme` ('light'/'dark') + localStorage 저장 | `<html data-theme>` 변경 → CSS 변수로 전체 색 전환, 버튼 아이콘 🌙↔☀️ |
| 문의 폼 | 입력(input) / 제출(submit) | `formErrors`, `isSubmitting`, `submitStatus` | 필드 아래 에러 문구·빨간 테두리, 전송 중 버튼 비활성화, 성공·실패 메시지 |
| GitHub 프로젝트 | 페이지 로드 / 다시 시도 클릭 | `projectState` (loading/success/empty/error), `repos` | 스피너, 카드 목록, 빈 상태 문구, 에러 문구 + 재시도 버튼 |
| 언어 필터 (보너스) | 필터 버튼 클릭 | `selectedLanguage` | `repos.filter()`로 해당 언어 카드만 다시 렌더링, 선택 버튼 강조 |
| 타이핑 효과 (보너스) | 타이머(`setTimeout`) | `phraseIndex`, `charIndex`, `isDeleting` | `slice(0, charIndex)`로 소개 문구를 한 글자씩 표시·삭제, 문장 순환 |
| 앱 설치 버튼 | `beforeinstallprompt` / 설치 클릭 / `appinstalled` | `canInstall` | 설치 가능할 때만 버튼 표시 |

## 다크 모드 동작 방식
- 테마 결정 우선순위: ① localStorage에 저장된 사용자 선택 → ② 기기 설정(`prefers-color-scheme`, 보너스) → ③ 라이트
- localStorage key: `theme` (값: `light` / `dark`)
- `js/theme-init.js`를 head에서 defer 없이 먼저 실행해 새로고침 시 밝은 화면이 번쩍이는 현상 방지
- 사용자가 직접 고른 적이 없으면 페이지를 연 상태에서 기기 설정을 바꿔도 즉시 반영

## 인터랙션 기준값
| 기능 | 기준값 | 설명 |
|---|---|---|
| 네비게이션 배경 변경 | 60px | 스크롤 60px 이상에서 헤더 배경색·그림자 표시 |
| 스크롤 탑 버튼 | 300px | 스크롤 300px 이상에서 버튼 표시 |
| 스크롤 애니메이션 | threshold 0.2 | 섹션의 20%가 화면에 보이면 나타남 (Intersection Observer) |
| 타이핑 효과 | 쓰기 100ms / 지우기 50ms / 멈춤 2000ms | 동작 줄이기 설정 시 효과 없이 문구 표시 |

## 문의 폼 검증 규칙
| 필드 | 규칙 | 에러 메시지 |
|---|---|---|
| 이름 | 필수 (공백만 입력 불가) | 이름을 입력해 주세요. |
| 이메일 | 필수 + 형식 (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) | 이메일을 입력해 주세요. / 이메일 형식이 올바르지 않습니다. |
| 메시지 | 필수 (공백만 입력 불가) | 메시지를 입력해 주세요. |

- 제출 시 `event.preventDefault()`로 새로고침을 막고 전체 검사 → 실패하면 첫 번째 오류 필드로 포커스 이동
- 오류가 있는 필드는 입력할 때마다 다시 검사해 고치는 즉시 메시지 제거
- 전송 중에는 버튼을 비활성화해 중복 전송 방지
- (보너스) Formspree로 실제 이메일 전송, 실패 시 오류 메시지 표시

## GitHub API 연동
- 엔드포인트: `https://api.github.com/users/moddugachi/repos?sort=updated&per_page=100`
- `fetch` + `async/await` + `try/catch`로 호출, 포크 저장소는 `filter`로 제외
- `map`으로 저장소 데이터를 카드 HTML로 변환해 렌더링

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너 + "프로젝트를 불러오는 중..." |
| 성공 | 저장소 카드 목록 + 언어 필터 버튼 |
| 빈 상태 | "표시할 프로젝트가 없습니다." |
| 에러 | "프로젝트를 불러올 수 없습니다." + 원인 안내 + 다시 시도 버튼 |

- 레이트 리밋(인증 없이 시간당 60회) 초과 시 403/429 응답을 에러 상태로 표시
- 외부 데이터는 `escapeHTML()`로 특수문자를 바꾼 뒤 `innerHTML`에 넣어 XSS 방지

## JavaScript 작성 규칙
- `var` 대신 `const`(바뀌지 않는 값), `let`(바뀌는 상태)만 사용
- HTML `onclick` 대신 `addEventListener`로 이벤트 연결
- 이벤트 함수는 상태만 바꾸고, 화면 변경은 `render...()` 함수 한 곳에서 처리

## PWA (설치형 웹앱)
- `manifest.json`: 앱 이름 "모두가치", `display: standalone`(주소창 없는 앱 화면), 전용 아이콘 3종(192, 512, maskable)
- `sw.js` 서비스 워커: 네트워크 우선 전략 — 온라인이면 최신 파일, 오프라인이면 캐시된 파일로 응답 (외부 API 요청은 제외)
- 설치 가능 시(`beforeinstallprompt`) 헤더에 "앱 설치" 버튼 표시
- 아이콘: 두 고리가 엮인 모양으로 "사람을 잇다"를 표현

## 진행 기록
- [x] 0단계: 프로젝트 구조 생성, CSS/JS 연결 확인
- [x] 1단계: 시맨틱 HTML 구조 (6개 섹션, 앵커 네비게이션, 문의 폼, 보너스용 영역)
- [x] 2단계: CSS 변수 및 다크 모드 변수 정의
- [x] 3단계: Flexbox/Grid 레이아웃, 반응형(768px/1024px), hover 효과
- [x] 4단계: 햄버거 메뉴 (상태 → 렌더링 패턴)
- [x] 5단계: 부드러운 스크롤, 헤더 배경 변경(60px), 스크롤 탑 버튼(300px), 스크롤 애니메이션(0.2)
- [x] 6단계: 다크 모드 + localStorage + 시스템 다크 모드 감지(보너스 4)
- [x] 7단계: 폼 유효성 검사 + Formspree 실제 전송(보너스 3)
- [x] 8단계: GitHub API 연동(4가지 상태) + 언어별 필터(보너스 1)
- [x] 9단계: Hero 타이핑 효과(보너스 2)
- [x] 10단계: 전용 아이콘 + PWA 설치 (manifest, 서비스 워커, 설치 버튼)