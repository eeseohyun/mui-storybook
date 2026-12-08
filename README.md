# MUI Workbench

Material UI와 MUI X 컴포넌트를 탐색하는 Storybook입니다. 사이드바에서 컴포넌트를 선택하면 Docs의 예제와 소스 코드, Canvas의 조작 가능한 데모를 볼 수 있습니다.

[배포된 Storybook 열기](https://mui-storybook-gamma.vercel.app/)

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm ci
npm run storybook
```

기본 주소는 http://localhost:6006 입니다.

## 카탈로그

- Material UI의 Inputs, Data Display, Feedback, Surfaces, Navigation, Layout, Utils와 Lab의 Masonry 및 Timeline을 제공합니다.
- MUI X Community의 Data Grid, Date and Time Pickers, Charts, Tree View, Scheduler, Chat을 제공합니다. Scheduler와 Chat은 Preview이며 Chat 예제는 로컬 응답을 사용합니다.
- Number Field와 Menubar 예제는 Base UI를 사용합니다.
- 상단 Theme과 Density에서 화면 모드와 밀도를 바꿀 수 있습니다.

## Data Grid

Data Grid의 **Community / Pro / Premium** 스토리에서 기능별 최소 에디션과 패키지를 확인할 수 있습니다. 실행 예제는 Community 패키지를 사용하며 Pro와 Premium 실행에는 해당 상용 라이선스가 필요합니다.

기본 Controls, 정렬과 필터, 제어형 모델, 다중 헤더와 셀 편집, 행 추가 및 삭제, 서버 페이지네이션 모의, 커스텀 툴바와 CSV, 로딩·빈 상태·실패 후 재시도, 5,000행 가상화 예제가 있습니다. 예제의 변경 사항은 브라우저 메모리에 저장됩니다.

## 브라우저 코드 Playground

컴포넌트의 Canvas에서 **코드 편집**을 열고 `Story.tsx` 또는 `theme.ts`를 바꾼 뒤 **코드 실행**을 누르세요. 코드가 격리된 미리보기에서 실행됩니다. Playground는 카탈로그 예제에서 사용하는 패키지와 import 경로를 지원합니다.

**브라우저에 저장**을 누르면 현재 스토리의 두 파일이 이 브라우저에 저장됩니다. **원본 복원**으로 편집본을 초기화할 수 있고, 복원한 버전을 유지하려면 다시 저장하면 됩니다.

## 검증과 정적 빌드

```bash
npm run typecheck
npm run build-storybook
```

정적 파일은 `storybook-static/`에 생성됩니다.

- [Material UI 컴포넌트](https://mui.com/components/)
- [MUI X Data Grid](https://mui.com/x/react-data-grid/)
