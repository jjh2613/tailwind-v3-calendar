# Quick Start Guide

## 🚀 5분 만에 시작하기 (개발자용)

### 1. 의존성 설치

```bash
pnpm install
```

### 2. 라이브러리 빌드

```bash
pnpm build
```

### 3. 데모 앱 실행

```bash
pnpm dev
```

브라우저에서 `http://localhost:5173` 열기

## 📦 npm 패키지로 사용하기 (배포 후)

### 1. 설치

```bash
npm install @tw-calendar/calendar
# or
pnpm add @tw-calendar/calendar
```

### 2. Tailwind 설정

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@tw-calendar/calendar/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
      },
    },
  },
};
```

### 3. 기본 사용법

```tsx
import { MonthView } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles';

function App() {
  const events = [
    {
      id: '1',
      title: 'Meeting',
      start: new Date(2024, 0, 15, 10, 0),
      end: new Date(2024, 0, 15, 11, 0),
    },
  ];

  return (
    <MonthView
      date={new Date()}
      events={events}
      onEventClick={(event) => console.log(event)}
    />
  );
}
```

## 🎨 View 예제

### Month View

```tsx
<MonthView
  date={new Date()}
  events={events}
  weekStartsOn={0}
  showWeekends={true}
  onEventClick={handleEventClick}
  onDateClick={handleDateClick}
/>
```

### Week View

```tsx
<WeekView
  date={new Date()}
  events={events}
  startHour={8}
  endHour={18}
  slotDuration={30}
  onEventClick={handleEventClick}
/>
```

### Day View

```tsx
<DayView
  date={new Date()}
  events={events}
  startHour={8}
  endHour={18}
  onEventClick={handleEventClick}
/>
```

### Resource Day View

```tsx
const resources = [
  { id: 'room-1', title: 'Conference Room A' },
  { id: 'room-2', title: 'Conference Room B' },
];

<ResourceDayView
  date={new Date()}
  events={events}
  resources={resources}
  startHour={8}
  endHour={18}
  onEventClick={handleEventClick}
/>
```

## 🛠️ 개발 워크플로우

### 라이브러리 수정

1. `packages/calendar/src/` 에서 코드 수정
2. `pnpm build` 실행
3. Demo 앱에서 확인

### Watch 모드

```bash
cd packages/calendar
pnpm dev  # 변경사항 자동 빌드
```

다른 터미널에서:

```bash
pnpm --filter demo dev  # 데모 앱 실행
```

## 📚 다음 단계

- [README.md](./README.md) - 전체 문서
- [EXTENDING.md](./EXTENDING.md) - 새 View 추가 방법
- [CONTRIBUTING.md](./CONTRIBUTING.md) - 기여 가이드
- [DEPLOYMENT.md](./DEPLOYMENT.md) - npm 배포 방법

## 💡 팁

### Dark Mode

```tsx
<div className="dark">
  <MonthView {...props} />
</div>
```

### 커스텀 스타일링

```tsx
<MonthView
  className="my-custom-calendar"
  {...props}
/>
```

CSS:

```css
.my-custom-calendar {
  /* 커스텀 스타일 */
}
```

### 날짜 네비게이션

```tsx
import { useDateNavigation } from '@tw-calendar/calendar';

function MyCalendar() {
  const { currentDate, goToNext, goToPrevious, goToToday } = 
    useDateNavigation(new Date(), 'month');

  return (
    <>
      <button onClick={goToPrevious}>이전</button>
      <button onClick={goToToday}>오늘</button>
      <button onClick={goToNext}>다음</button>
      <MonthView date={currentDate} />
    </>
  );
}
```

## 🐛 문제 해결

### 타입 에러

타입이 인식되지 않으면:

```bash
pnpm build  # 타입 정의 재생성
```

### 스타일이 적용되지 않음

CSS를 import 했는지 확인:

```tsx
import '@tw-calendar/calendar/styles.css';
```

### 빌드 실패

```bash
# 의존성 재설치
rm -rf node_modules
pnpm install

# 다시 빌드
pnpm build
```

## 📞 도움말

문제가 있으면:
1. Demo 앱의 구현 참고 (`packages/demo/src/App.tsx`)
2. 타입 정의 확인 (`packages/calendar/src/types/index.ts`)
3. GitHub Issues 생성
