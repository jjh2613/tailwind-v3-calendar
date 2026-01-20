# Frequently Asked Questions (FAQ)

## Installation & Setup

### Q: Tailwind CSS를 설치해야 하나요?

**A: 네! Tailwind CSS v3.x가 필요합니다.**

이 라이브러리는 Tailwind CSS를 peer dependency로 사용합니다. 
프로젝트에 Tailwind를 설정하고 라이브러리 경로를 content에 추가해야 합니다:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@tw-calendar/calendar/**/*.{js,ts,jsx,tsx}',
  ],
  // ...
};
```

### Q: Do I need to install Tailwind CSS?

**A: Yes! Tailwind CSS v3.x is required.**

This library uses Tailwind CSS as a peer dependency. 
You need to set up Tailwind in your project and add the library path to the content array:

```js
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@tw-calendar/calendar/**/*.{js,ts,jsx,tsx}',
  ],
  // ...
};
```

### Q: 왜 Tailwind를 peer dependency로 사용하나요?

**A: 중복을 방지하고 커스터마이징을 쉽게 하기 위해서입니다.**

장점:
- ✅ 클래스 중복 없음 (번들 크기 최적화)
- ✅ 사용자의 Tailwind 설정으로 직접 커스터마이징
- ✅ 일관된 디자인 시스템
- ✅ Tree-shaking 최적화

### Q: 스타일이 적용되지 않아요

**A:** 다음을 확인하세요:

1. Tailwind가 설정되었는지:
```js
// tailwind.config.js
content: [
  './node_modules/@tw-calendar/calendar/**/*.{js,ts,jsx,tsx}',
]
```

2. CSS variables를 import했는지:
```tsx
import '@tw-calendar/calendar/styles';
```

3. Tailwind directives가 글로벌 CSS에 있는지:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Q: TypeScript 타입이 인식되지 않아요

**A:** 라이브러리가 제대로 설치되었는지 확인하세요:

```bash
npm install @tw-calendar/calendar
```

타입은 자동으로 포함됩니다. `tsconfig.json`의 `moduleResolution`이 `"bundler"` 또는 `"node16"`인지 확인하세요.

## Styling & Customization

### Q: 색상을 변경하고 싶어요

**A:** 두 가지 방법이 있습니다:

**방법 1: CSS Variables 오버라이드**

```css
:root {
  --primary: 220 90% 50%;           /* 메인 색상 */
  --primary-foreground: 0 0% 100%;  /* 메인 텍스트 */
  --border: 220 13% 91%;            /* 테두리 색상 */
}
```

**방법 2: Tailwind Config 수정 (권장)**

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',
          foreground: '#ffffff',
        },
        // ... 기타 색상
      },
    },
  },
};
```

### Q: Dark mode를 활성화하려면?

**A:** 최상위 요소에 `dark` 클래스를 추가하세요:

```tsx
<div className="dark">
  <MonthView {...props} />
</div>
```

또는 전역으로:

```tsx
document.documentElement.classList.add('dark');
```

### Q: 커스텀 className을 추가할 수 있나요?

**A:** 네! 모든 View 컴포넌트는 `className` prop을 지원합니다:

```tsx
<MonthView
  className="my-custom-calendar"
  {...props}
/>
```

### Q: 특정 이벤트만 다른 스타일을 적용하려면?

**A:** 이벤트 객체에 색상 속성을 사용하세요:

```tsx
const events = [
  {
    id: '1',
    title: 'Important',
    start: new Date(),
    end: new Date(),
    color: '#ef4444',           // 빨간색
    backgroundColor: '#fecaca',  // 연한 빨간색 배경
    borderColor: '#dc2626',      // 테두리
    textColor: '#7f1d1d',        // 텍스트
  },
];
```

## Features

### Q: 한국어 로케일을 사용하려면?

**A:** date-fns의 로케일을 import해서 전달하세요:

```tsx
import { ko } from 'date-fns/locale';

<MonthView
  date={new Date()}
  locale={ko}
  {...props}
/>
```

### Q: 주가 월요일에 시작하게 하려면?

**A:** `weekStartsOn` prop을 사용하세요:

```tsx
<MonthView
  weekStartsOn={1}  // 0: 일요일, 1: 월요일, ...
  {...props}
/>
```

### Q: 주말을 숨기려면?

**A:** `showWeekends={false}`:

```tsx
<MonthView
  showWeekends={false}
  {...props}
/>
```

### Q: 근무 시간만 표시하려면?

**A:** `startHour`와 `endHour`를 설정하세요:

```tsx
<WeekView
  startHour={9}   // 오전 9시부터
  endHour={18}    // 오후 6시까지
  {...props}
/>
```

### Q: 시간 슬롯 간격을 변경하려면?

**A:** `slotDuration`을 분 단위로 설정:

```tsx
<WeekView
  slotDuration={15}  // 15분 간격
  {...props}
/>
```

### Q: 올데이 이벤트를 만들려면?

**A:** `allDay: true`를 설정:

```tsx
const event = {
  id: '1',
  title: 'All Day Event',
  start: new Date(),
  end: new Date(),
  allDay: true,
};
```

### Q: 여러 날짜에 걸친 이벤트를 만들려면?

**A:** start와 end 날짜를 다르게 설정하면 자동으로 처리됩니다:

```tsx
import { startOfDay, addDays } from 'date-fns';

const events = [
  // 3일간의 컨퍼런스
  {
    id: '1',
    title: 'Tech Conference',
    start: startOfDay(new Date()),
    end: startOfDay(addDays(new Date(), 3)),
    allDay: true,
    color: '#ef4444',
  },
  // 1주일 출장
  {
    id: '2',
    title: 'Business Trip',
    start: startOfDay(new Date(2024, 0, 15)),
    end: startOfDay(new Date(2024, 0, 22)),
    allDay: true,
  },
];
```

MonthView에서는 자동으로:
- 시작일에 ▶ 표시
- 중간일에 ━ 표시
- 종료일에 ◀ 표시
- 굵은 글씨로 강조

## Integration

### Q: React 외의 프레임워크에서 사용할 수 있나요?

**A:** 현재는 React 전용입니다. React 18 이상이 필요합니다.

### Q: Next.js에서 사용하려면?

**A:** 기본 사용법과 동일합니다:

```tsx
'use client'; // App Router 사용 시

import { MonthView } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles.css';

export default function Calendar() {
  return <MonthView date={new Date()} />;
}
```

### Q: SSR (Server-Side Rendering)을 지원하나요?

**A:** 네! 컴포넌트는 SSR 호환됩니다. 단, `Date` 객체를 사용할 때 서버/클라이언트 시간대 차이에 주의하세요.

### Q: Vite가 아닌 다른 번들러(webpack, Rollup)에서도 작동하나요?

**A:** 네! ESM과 CommonJS를 모두 지원하므로 대부분의 번들러에서 작동합니다.

## Performance

### Q: 이벤트가 많을 때 성능이 괜찮나요?

**A:** 네, 최적화되어 있습니다:
- `useMemo`로 계산 결과 캐싱
- 필요한 날짜 범위의 이벤트만 필터링
- Virtual scrolling은 현재 미지원 (향후 추가 가능)

수백 개의 이벤트까지는 문제없지만, 수천 개 이상이면 페이지네이션이나 필터링을 권장합니다.

### Q: 번들 크기는 얼마나 되나요?

**A:** 
- Library (minified): ~35KB (gzip: ~10KB)
- CSS: ~8KB (gzip: ~2.5KB)
- date-fns는 peer dependency로 별도

Tree-shaking을 지원하므로 사용하는 View만 번들에 포함됩니다.

## Troubleshooting

### Q: "Cannot find module '@tw-calendar/calendar'" 에러

**A:** 
1. 패키지가 설치되었는지 확인: `npm list @tw-calendar/calendar`
2. node_modules를 삭제하고 재설치: `rm -rf node_modules && npm install`
3. 패키지 이름이 정확한지 확인

### Q: 빌드 시 CSS 경고가 나와요

**A:** Vite 사용 시 CSS 처리 방식 때문일 수 있습니다. 무시해도 안전합니다.

### Q: date-fns 버전 충돌

**A:** date-fns v3.x를 사용하세요:

```bash
npm install date-fns@^3.0.0
```

## Development

### Q: 라이브러리를 수정하고 싶어요

**A:** 
1. Repository를 fork
2. `pnpm install`
3. `pnpm build` - 라이브러리 빌드
4. `pnpm dev` - 데모 앱 실행

자세한 내용은 [CONTRIBUTING.md](./CONTRIBUTING.md) 참조.

### Q: 새로운 View를 추가하고 싶어요

**A:** [EXTENDING.md](./EXTENDING.md) 가이드를 참조하세요. 

기본 구조:
1. `src/types/index.ts`에 타입 정의
2. `src/views/YourView/` 생성
3. Core utilities 사용
4. Main export에 추가

### Q: 버그를 발견했어요

**A:** GitHub Issues에 리포트해주세요:
- 재현 가능한 예제 포함
- 예상 동작 vs 실제 동작 설명
- 브라우저/환경 정보

## Advanced Usage

### Q: 이벤트 드래그 앤 드롭을 지원하나요?

**A:** 현재는 미지원입니다. 하지만 `onDateClick`과 상태 관리를 통해 구현할 수 있습니다.

### Q: 재귀 이벤트(recurring events)를 지원하나요?

**A:** 라이브러리 자체는 미지원이지만, date-fns나 rrule을 사용해 외부에서 구현 가능합니다:

```tsx
import { rrulestr } from 'rrule';

// 재귀 규칙에서 이벤트 생성
const dates = rrulestr('FREQ=WEEKLY;COUNT=10').all();
const events = dates.map(date => ({
  id: String(date.getTime()),
  title: 'Weekly Meeting',
  start: date,
  end: addHours(date, 1),
}));
```

### Q: 타임존 처리는 어떻게 하나요?

**A:** date-fns-tz를 사용하세요:

```tsx
import { utcToZonedTime, zonedTimeToUtc } from 'date-fns-tz';

const event = {
  start: utcToZonedTime(utcDate, 'Asia/Seoul'),
  // ...
};
```

## Contributing

### Q: 기여하고 싶어요!

**A:** 환영합니다! [CONTRIBUTING.md](./CONTRIBUTING.md)를 읽어주세요.

### Q: 기능 요청은 어디에?

**A:** GitHub Issues에 "Feature Request" 라벨로 등록해주세요.

---

더 궁금한 점이 있다면 GitHub Issues에 질문해주세요!
