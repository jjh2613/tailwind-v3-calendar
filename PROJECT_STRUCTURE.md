# TW Calendar - Project Structure

## Overview

이 프로젝트는 pnpm workspace를 사용한 monorepo 구조입니다.

```
tw-calendar/
├── packages/
│   ├── calendar/          # 메인 라이브러리 (npm 배포용)
│   └── demo/              # 데모 애플리케이션
├── README.md              # 프로젝트 문서
├── CONTRIBUTING.md        # 기여 가이드
├── EXTENDING.md          # 확장 가이드 (새 View 추가 방법)
├── DEPLOYMENT.md         # npm 배포 가이드
└── pnpm-workspace.yaml   # workspace 설정
```

## Library Structure (`packages/calendar/`)

### Source Code (`src/`)

```
src/
├── core/                  # 비즈니스 로직 레이어
│   ├── date/             # 날짜 계산 로직 (date-fns 기반)
│   │   └── utils.ts      # 모든 날짜 연산 함수
│   ├── events/           # 이벤트 처리 로직
│   │   └── utils.ts      # 이벤트 필터링, 정렬, 레이아웃 계산
│   └── resources/        # 리소스 관리 로직
│       └── utils.ts      # 리소스 그룹핑, 매핑
│
├── views/                # View 컴포넌트 (독립적)
│   ├── MonthView/
│   │   ├── MonthView.tsx
│   │   └── index.ts
│   ├── WeekView/
│   │   ├── WeekView.tsx
│   │   └── index.ts
│   ├── DayView/
│   │   ├── DayView.tsx
│   │   └── index.ts
│   └── ResourceDayView/
│       ├── ResourceDayView.tsx
│       └── index.ts
│
├── components/           # 재사용 가능한 UI 컴포넌트
│   ├── EventItem.tsx    # 이벤트 렌더링
│   ├── DayCell.tsx      # 월간 뷰의 날짜 셀
│   └── TimeGrid.tsx     # 시간 그리드 (주간/일간 뷰용)
│
├── hooks/               # React Hooks
│   ├── useCalendarEvents.ts    # 이벤트 필터링 훅
│   ├── useDateNavigation.ts    # 날짜 네비게이션 훅
│   └── index.ts
│
├── types/               # TypeScript 타입 정의
│   └── index.ts        # 모든 public 타입
│
├── utils/              # 유틸리티 함수
│   └── cn.ts          # className 병합 함수
│
├── styles/            # 글로벌 스타일
│   └── main.css      # Tailwind + 커스텀 스타일
│
└── index.ts          # 메인 export 파일
```

### Build Output (`dist/`)

빌드 후 생성되는 파일:

```
dist/
├── index.js          # ESM 빌드
├── index.cjs         # CommonJS 빌드
├── index.d.ts        # TypeScript 타입 정의
├── style.css         # 번들된 CSS
└── [타입 정의 파일들]
```

## Demo App Structure (`packages/demo/`)

```
src/
├── App.tsx           # 메인 앱 (View 전환, 컨트롤)
├── main.tsx          # 엔트리 포인트
├── index.css         # 글로벌 스타일
└── data/
    ├── sampleEvents.ts     # 테스트용 이벤트 데이터
    └── sampleResources.ts  # 테스트용 리소스 데이터
```

## Key Design Principles

### 1. 레이어 분리

- **Core Layer**: 순수 비즈니스 로직 (React 독립적)
- **View Layer**: React 컴포넌트 (프레젠테이션만)
- **Component Layer**: 재사용 가능한 UI 요소

### 2. View 독립성

각 View는:

- 독립적으로 import 가능
- 다른 View에 의존하지 않음
- 공통 core 로직만 사용

```typescript
// 사용자는 필요한 View만 import
import { MonthView } from '@tw-calendar/calendar';
// WeekView, DayView 등은 번들에 포함되지 않음 (tree-shaking)
```

### 3. Props 기반 제어

모든 View는 제어형 컴포넌트:

- 상태를 외부에서 관리
- 명시적인 이벤트 핸들러
- 예측 가능한 동작

### 4. TypeScript First

- 모든 public API에 타입 제공
- 엄격한 타입 체크
- 타입 export로 사용자 지원

## Adding New Views

새 View를 추가하려면:

1. `src/views/YourView/` 디렉토리 생성
2. `types/index.ts`에 `YourViewProps` 추가
3. `YourView.tsx` 구현 (core 유틸리티 사용)
4. `src/index.ts`에 export 추가

자세한 내용은 `EXTENDING.md` 참조.

## Build Commands

```bash
# 의존성 설치
pnpm install

# 라이브러리 빌드
pnpm build

# 데모 앱 실행
pnpm dev

# 데모 앱 빌드
pnpm build:demo
```

## File Naming Conventions

- Components: PascalCase (`MonthView.tsx`)
- Utilities: camelCase (`utils.ts`)
- Types: PascalCase for interfaces (`CalendarEvent`)
- Hooks: camelCase with 'use' prefix (`useCalendarEvents.ts`)

## Import Aliases

라이브러리 내부에서 `@/` 별칭 사용:

```typescript
import { getMonthViewDays } from '@/core/date/utils';
import type { CalendarEvent } from '@/types';
```

## Package Exports

`package.json`에서 정의된 exports:

```json
{
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    },
    "./styles.css": "./dist/style.css"
  }
}
```

사용자는 다음과 같이 import:

```typescript
import { MonthView } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles.css';
```

## Dependencies

### Production Dependencies

- `date-fns`: 날짜 연산 (모든 날짜 로직에 사용)

### Peer Dependencies

- `react`: ^18.0.0
- `react-dom`: ^18.0.0

### Dev Dependencies

- TypeScript
- Vite (빌드 도구)
- Tailwind CSS
- vite-plugin-dts (타입 정의 생성)

## Testing Strategy

현재 구현:

- Demo 앱을 통한 수동 테스트

추가 가능:

- Unit tests (Vitest)
- Component tests (React Testing Library)
- E2E tests (Playwright)

## Performance Considerations

- `useMemo`로 비용이 큰 계산 메모이제이션
- `useCallback`로 이벤트 핸들러 최적화
- Tree-shaking 지원 (독립 View imports)
- CSS-in-JS 없음 (번들 크기 최소화)

## Browser Support

- Modern browsers (ES2020+)
- No IE11 support
- CSS Grid & Flexbox 사용

## Styling Architecture

- Tailwind CSS v3
- CSS Custom Properties (테마)
- Dark mode via `dark` class
- `className` prop으로 커스터마이징 가능

## License

MIT
