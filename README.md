# 안규빈 임베디드 포트폴리오

React + Vite로 만든 BSP·임베디드 소프트웨어 포트폴리오입니다.

## 실행

```powershell
npm.cmd install
npm.cmd run dev
```

터미널에 표시된 주소를 브라우저에서 엽니다. PowerShell 실행 정책 때문에 `npm` 실행이 막히면 위처럼 `npm.cmd`를 사용하세요.

## 수정할 파일

- `src/data/portfolio.js`: 연락처, 대표 프로젝트 설명·태그·구현 범위·GitHub 링크, 기술 역량
- `src/App.jsx`: 소개 문구, 섹션 배치와 화면 구성
- `src/App.css`: 레이아웃, 색상, 반응형 디자인
- `src/index.css`: 전체 글꼴, 기본 스타일
- `public/images/`: PDF에서 추출한 프로젝트 이미지
- `public/portfolio.pdf`: 방문자가 열어 볼 포트폴리오 원본
- `index.html`: 브라우저 제목과 검색 설명

프로젝트는 `projects` 배열의 객체 하나를 복사해 추가하세요. `category`는 `HW`, `Embedded`, `Vision` 중 하나로 지정합니다. 첫 프로젝트의 `featured: true`는 넓게 표시하는 옵션입니다. 사진이 없는 Bare-metal 프로젝트는 코드 계층을 보여주는 도식으로 표시합니다.

본문과 상단 메뉴는 소개 → 기술 역량 → 프로젝트 순서입니다. EO/IR은 같은 팀 프로젝트의 플랫폼 구축(Embedded)과 영상·추적 제어(Vision)를 나누어 소개합니다.

## 다음에 보강할 내용

- Zynq: BSP 빌드 환경, 실제 수정한 Device Tree·드라이버, 부팅 로그와 트러블슈팅 사례
- Bare-metal: 기능별 구현 상태, 실기 보드 검증 범위, UART·인터럽트·타이머 동작 로그
- STM32: 드라이버 구조, Task·Queue 연결도, 메모리와 추론 성능의 측정 조건

내용은 제공된 포트폴리오를 바탕으로 옮겼습니다. 프로젝트 상태와 측정값은 공개 전 최신 개발 기록과 대조하세요.

## 배포용 빌드

```powershell
npm.cmd run build
npm.cmd run preview
```

배포 파일은 `dist/`에 생성됩니다. 로컬 미리보기에서는 터미널에 표시된 `/developer_portfolio/` 주소로 접속하세요.

## GitHub Pages 배포

배포 주소: https://mainform.github.io/developer_portfolio/

1. GitHub 저장소의 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
2. 이 변경 사항을 커밋하고 `main` 브랜치에 push합니다.
3. **Actions** 탭에서 **Deploy portfolio to GitHub Pages** 작업이 성공했는지 확인합니다.

이후 `main`에 push하면 `.github/workflows/deploy.yml`이 의존성 설치, 빌드, `dist/` 배포를 자동으로 실행합니다. **Actions → Deploy portfolio to GitHub Pages → Run workflow**로 수동 실행할 수도 있습니다. Pages 설정 전에 실행되어 실패했다면 설정 후 실패한 작업을 다시 실행하세요.

`vite.config.js`는 빌드 시 `/developer_portfolio/`를 기본 경로로 사용하며, 이미지와 PDF 링크도 이 경로를 따릅니다. 개발 서버(`npm.cmd run dev`)는 기존처럼 `/`에서 실행됩니다. 저장소 이름이나 배포 도메인이 바뀌면 `base`도 새 주소에 맞춰 수정하세요.

`node_modules/`와 `dist/`는 `.gitignore`에 포함되어 있으므로 커밋하지 않습니다.
