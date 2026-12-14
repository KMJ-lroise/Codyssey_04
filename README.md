# Creative Portfolio

순수 HTML, CSS, JavaScript로 만드는 크리에이터 포트폴리오입니다.
Digital Couture 디자인을 적용했습니다. 상단 아이콘으로 물과 불 테마를 전환할 수 있습니다. 테마 저장, 그래픽 애니메이션과 폼 검증을 지원합니다. GitHub API 연동은 다음 단계입니다.

## Windows에서 실행하기

1. VS Code에서 **Git: Clone** 명령을 실행하고 https://github.com/KMJ-lroise/Codyssey_04.git 을 입력합니다.
2. 복제한 폴더를 열고 확장 메뉴에서 Live Server(Ritwick Dey)를 설치합니다.
3. 파일 탐색기에서 `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.
4. 브라우저에서 Creative Portfolio 제목을 확인합니다. 파일을 저장하면 화면이 갱신됩니다.

## 파일별 역할

- `index.html`은 페이지 진입점입니다. 스크립트에 defer를 지정해 HTML 분석이 끝난 뒤 실행합니다.
- `css/style.css`에서 화면 크기와 테마에 따른 스타일을 관리합니다.
- `js/main.js`, `js/github.js`, `js/form.js`는 각각 화면 상호작용, GitHub API, 문의 폼 검증을 담당합니다.
- `images/`에는 웹페이지 이미지, `screenshots/`에는 제출용 화면을 보관합니다.

## STEP 5 화면

| 테마 | 데스크톱 | 모바일 |
| --- | --- | --- |
| Light | [1440px](screenshots/1440light.png) | [390px](screenshots/390light.png) |
| Dark | [1440px](screenshots/1440dark.png) | [390px](screenshots/390dark.png) |

모바일 기본 스타일에서 768px부터 가로 메뉴를, 1024px부터 2열 문의 영역을 사용합니다. JavaScript로 메뉴와 테마 상태를 관리합니다. 영문 제목에는 [Orbitron](fonts/OFL.txt)을 사용합니다.

## STEP 6 상호작용

- 메뉴를 누르면 체크 상태에 따라 active 클래스와 aria-expanded가 바뀝니다. 링크 선택 또는 Escape 키로 닫습니다.
- 시스템 테마를 기본값으로 사용합니다. 직접 선택한 테마는 localStorage의 theme 키에 저장하고 새로고침 시 우선 적용합니다.
- 스크롤 60px부터 헤더 배경이 바뀌고 300px부터 상단 이동 링크가 나타납니다. Intersection Observer의 threshold는 0.2입니다.
- 입력과 제출 시 빈 값과 이메일 형식을 검사합니다. 오류는 각 필드 아래에 표시하며 제출 시 첫 오류로 이동합니다. 실제 전송은 하지 않습니다.
- js/effects.js는 정적 WebP 위에 WebGL 입자 궤적과 Canvas 물방울 또는 불티를 합성합니다. WebGL을 사용할 수 없으면 Canvas만 사용합니다. 화면 밖에서는 렌더링을 중단하고 동작 줄이기 설정에서는 일시 정지로 시작합니다.
