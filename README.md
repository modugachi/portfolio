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

## 진행 기록
- [x] 0단계: 프로젝트 구조 생성, CSS/JS 연결 확인
- [x] 2단계: CSS 변수 및 다크 모드 변수 정의