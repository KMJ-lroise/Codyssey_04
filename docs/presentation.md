# Creative Portfolio 발표 대본과 코드 해설

## 3분 시연 대본

### 0:00–0:30 · 첫 화면

안녕하세요. 크리에이터 강민지입니다. 제가 관심을 가진 영상 합성과 웹 개발을 한 화면에서 보여주고 싶었습니다. 라이트 모드에서는 물방울이 내려오고 다크 모드에서는 불티가 올라옵니다. 배경 원화, WebGL로 그린 빛의 궤적, Canvas 입자를 겹쳐 한 장면을 만들었습니다.

**시연** 오른쪽 위 테마 아이콘을 누르고 효과를 잠시 멈췄다가 재생합니다.

### 0:30–1:05 · 테마와 메뉴

테마가 바뀌는 과정을 세 단계로 나눴습니다. 먼저 change 이벤트가 발생하면 선택한 값을 preference에 넣습니다. 그다음 renderTheme 함수가 HTML의 data-theme 속성을 바꿉니다. 마지막으로 그 속성에 맞는 CSS 변수가 적용돼 배경과 글자색이 함께 바뀝니다. 선택한 테마는 브라우저에 저장되므로 새로고침해도 유지됩니다.

**시연** 한 번 새로고침하고 화면을 390px로 줄입니다. 메뉴에서 Skills를 선택한 뒤 Projects로 이동합니다.

### 1:05–1:55 · 프로젝트 데이터

GitHub에서 제 공개 저장소를 불러옵니다. 요청 중에는 로딩 문구가 보입니다. 결과가 도착하면 제 계정 소유의 원본 저장소만 남기고 카드로 만듭니다. 표시할 결과가 없으면 빈 목록 안내가 뜨고, 요청에 실패하면 다시 시도할 수 있습니다.

언어 버튼을 누르면 이미 받은 배열에서 해당 언어만 골라 화면을 다시 그립니다. 그래서 필터를 여러 번 바꿔도 GitHub 호출 횟수가 늘어나지 않습니다.

**시연** 개발자 도구 Network 탭을 열고 Python과 All을 번갈아 누릅니다. API가 제한된 경우 반복해서 새로고침하지 말고 [캡처](../screenshots/1440light.png)로 카드 화면을 설명합니다.

### 1:55–2:35 · 폼 검증

이 폼은 입력 검증을 연습하는 기능입니다. 입력할 때는 해당 필드만 검사합니다. 제출할 때는 모든 필드를 검사해서 잘못된 첫 항목으로 포커스를 옮깁니다. 입력이 올바르면 확인 메시지가 표시되고 실제 이메일은 발송되지 않습니다.

**시연** 빈 폼으로 제출한 뒤 이름과 메시지를 입력합니다. 이메일에 test를 입력하고 test@example.com으로 고친 뒤 다시 제출합니다.

### 2:35–3:00 · 마무리

테마, 프로젝트 필터, 문의 폼은 기능이 다르지만 사용자의 행동에 따라 상태가 달라지고 화면이 그 상태를 반영한다는 공통점이 있습니다. 다음에는 이 구조를 React의 상태와 컴포넌트로 옮기면서 직접 DOM을 갱신하는 코드가 어떻게 바뀌는지 비교해 보고 싶습니다.

## 코드에서 확인할 부분

| 기능 | 이벤트 | 상태 | DOM 업데이트 |
| --- | --- | --- | --- |
| [메뉴](../js/main.js) | 버튼 click | 메뉴 열림 여부 | active 클래스와 aria-expanded를 함께 갱신 |
| [테마](../js/main.js) | change | preference | data-theme과 체크 상태를 갱신 |
| [저장소](../js/github.js) | 최초 실행 또는 재시도 | phase, repos, limited | 상태 문구, 재시도 버튼, 카드 변경 |
| [필터](../js/github.js) | 언어 버튼 click | language | aria-pressed와 카드 목록 갱신 |
| [문의](../js/form.js) | input, submit | 오류 문구와 유효성 | aria-invalid, 필드 안내, 포커스 갱신 |

### 질문 1. 왜 시맨틱 태그를 사용했나요?

[HTML](../index.html)에서 주요 탐색 링크는 nav, 핵심 내용은 main, 주제별 영역은 section으로 나눴습니다. 저장소 하나는 제목, 설명, 링크를 갖춘 독립 콘텐츠여서 article로 만들었습니다. 화면 읽기 프로그램에서도 영역별 탐색이 가능합니다.

### 질문 2. Flexbox와 Grid는 어떻게 구분했나요?

[CSS](../css/style.css)에서 로고와 메뉴는 한 줄의 정렬과 간격이 중요해 Flexbox를 사용했습니다. 카드 영역은 여러 행과 열을 맞춰야 해서 Grid를 선택했습니다. auto-fit으로 들어갈 열 수를 정하고 minmax로 최소 너비와 남은 공간 배분을 지정합니다.

### 질문 3. querySelector와 addEventListener는 어떻게 연결되나요?

querySelector로 첫 요소를 찾고 addEventListener로 이벤트가 발생할 때 실행할 함수를 등록합니다. 여러 입력 필드는 querySelectorAll로 찾고 forEach로 각각 이벤트를 등록합니다. submit에서 preventDefault를 호출해 기본 제출을 막습니다.

### 질문 4. ES6 문법은 어디에 썼나요?

아래는 [프로젝트 렌더링 함수](../js/github.js)의 핵심 부분입니다.

```js
const { phase, language, repos, limited } = state;
const visible = repos.filter(repo => !language || languageOf(repo) === language);
status.textContent = `${language || '전체'} · ${visible.length}개 프로젝트`;
list.replaceChildren(...visible.map(createCard));
```

구조분해로 상태에서 필요한 값을 꺼냅니다. filter의 화살표 함수는 남길 항목을 판단합니다. 템플릿 리터럴로 개수 문구를 만들고 map으로 데이터를 카드 요소로 변환합니다. 저장소 설명은 textContent로 넣어 HTML처럼 보이는 내용도 글자로 표시합니다.

### 질문 5. fetch를 try/catch로만 감싸면 충분한가요?

fetch는 403이나 500 응답을 받아도 응답 객체를 반환할 수 있습니다. 그래서 await로 응답을 기다린 뒤 response.ok를 검사하고 실패하면 예외를 발생시킵니다. 성공 시 response.json()으로 데이터를 읽고, 실패 시 catch에서 error 상태로 전환합니다. 빈 배열은 정상 응답이어서 empty 상태로 구분합니다.
