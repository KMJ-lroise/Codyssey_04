# Creative Portfolio

순수 HTML, CSS, JavaScript로 만드는 크리에이터 포트폴리오입니다.
Digital Couture 디자인을 적용했습니다. 상단 아이콘으로 물과 불 테마를 전환할 수 있습니다. 테마 저장, 그래픽 애니메이션과 폼 검증을 지원합니다. GitHub API로 공개 프로젝트를 표시합니다.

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

## 제출용 전체 화면

| 테마 | 데스크톱 | 태블릿 | 모바일 |
| --- | --- | --- | --- |
| Light | [1440px](screenshots/1440light.png) | [768px](screenshots/768light.png) | [390px](screenshots/390light.png) |
| Dark | [1440px](screenshots/1440dark.png) | [768px](screenshots/768dark.png) | [390px](screenshots/390dark.png) |

[![라이트 모드 전체 페이지](screenshots/1440light.png)](screenshots/1440light.png)

모바일 기본 스타일에서 768px부터 가로 메뉴를, 1024px부터 2열 문의 영역을 사용합니다. JavaScript로 메뉴와 테마 상태를 관리합니다. 영문 제목에는 [Orbitron](fonts/OFL.txt)을 사용합니다.

## STEP 6 상호작용

- 메뉴를 누르면 체크 상태에 따라 active 클래스와 aria-expanded가 바뀝니다. 링크 선택 또는 Escape 키로 닫습니다.
- 시스템 테마를 기본값으로 사용합니다. 직접 선택한 테마는 localStorage의 theme 키에 저장하고 새로고침 시 우선 적용합니다.
- 스크롤 60px부터 헤더 배경이 바뀌고 300px부터 상단 이동 링크가 나타납니다. Intersection Observer의 threshold는 0.2입니다.
- 입력과 제출 시 빈 값과 이메일 형식을 검사합니다. 오류는 각 필드 아래에 표시하며 제출 시 첫 오류로 이동합니다. 실제 전송은 하지 않습니다.
- js/effects.js는 정적 WebP 위에 WebGL 입자 궤적과 Canvas 물방울 또는 불티를 합성합니다. WebGL을 사용할 수 없으면 Canvas만 사용합니다. 화면 밖에서는 렌더링을 중단하고 동작 줄이기 설정에서는 일시 정지로 시작합니다.

## STEP 7 GitHub 프로젝트

`js/github.js`는 GitHub REST API의 [공개 저장소 목록](https://api.github.com/users/KMJ-lroise/repos)을 최신 업데이트 순으로 가져옵니다. KMJ-lroise가 소유하며 Fork가 아닌 공개 저장소만 표시합니다. GitHub가 분류한 주 언어를 사용하고 언어가 없으면 미분류로 표시합니다.

- 요청 중에는 로딩 문구를 표시합니다. 성공하면 저장소 데이터를 카드로 변환하고 대상이 없으면 빈 목록을 안내합니다.
- 언어 버튼을 클릭하면 선택 상태를 바꾸고 이미 받은 배열을 필터링합니다. All을 누르면 전체 목록으로 돌아갑니다.
- 비인증 요청은 일반적으로 IP당 시간당 60회로 제한됩니다. 요청 실패 시 다시 시도 버튼이 나타납니다. 403 또는 429가 발생하면 잠시 기다린 후 재시도하세요.


## STEP 8 검증 기록

- Chromium 156에서 320, 375, 390, 767, 768, 844, 1023, 1024, 1440, 1920px 너비로 두 테마의 가로 넘침과 메뉴 전환을 확인했습니다.
- 메뉴의 Enter 및 Escape 조작, 스크롤 경계값, 테마 저장, 시스템 테마 변경, 타이핑, 그래픽 일시 정지와 폼 검증을 확인했습니다.
- GitHub API 실제 응답과 언어 필터를 확인했습니다. Fork, 빈 목록, 403 및 500 오류, 재시도는 모의 응답으로 확인했습니다.
- 테스트용 Chromium에서는 인증서 신뢰 오류로 실제 API 테스트에만 인증서 검증 예외를 사용했습니다. 사이트에는 예외를 적용하지 않았습니다.
- 캡처는 동작 줄이기를 켠 상태에서 검증된 공개 API 응답을 재사용했습니다. 화면 너비는 CSS 픽셀 기준이며 실제 기기 테스트와 배포 URL 검증은 포함하지 않습니다.
