// 0단계: JS 연결 확인용

// 1) 개발자도구 콘솔에 메시지 출력
console.log('main.js 연결 성공!');

// 2) 화면 문구 바꾸기 (querySelector + textContent 첫 연습)
const jsCheck = document.querySelector('#js-check');
jsCheck.textContent = 'JS 연결 성공! 화면 문구가 바뀌었습니다.';