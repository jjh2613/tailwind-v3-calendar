# Architecture Decision: Tailwind as Peer Dependency

## Decision

Tailwind CSS는 peer dependency로 제공하며, 컴파일된 CSS를 번들에 포함하지 않습니다.

## Rationale

### ✅ 장점

1. **중복 제거**

   - 사용자 앱이 Tailwind를 사용하는 경우, 클래스가 중복되지 않음
   - `mt-8`, `bg-muted` 등의 공통 클래스가 한 번만 생성됨
   - 번들 크기 최적화

2. **커스터마이징 용이성**

   - 사용자가 `tailwind.config.js`에서 직접 테마 수정
   - CSS variables 외에도 Tailwind의 모든 기능 활용 가능
   - 더 세밀한 제어 가능

3. **일관성**

   - 사용자 앱의 디자인 시스템과 통합
   - 동일한 Tailwind 설정 공유
   - 일관된 spacing, colors, 등

4. **최적화**
   - Tree-shaking이 더 효과적으로 작동
   - PurgeCSS가 사용하지 않는 클래스 제거
   - 프로덕션 번들 최소화

### ⚠️ 단점 및 해결책

1. **사용자가 Tailwind 설정 필요**

   - 해결: 명확한 문서 제공
   - 해결: 복사 가능한 설정 예제 제공
   - 해결: FAQ에 트러블슈팅 포함

2. **Tailwind를 안 쓰는 사용자는 번거로움**
   - 해결: Tailwind 설정이 5분이면 완료
   - 현실: 대부분의 모던 React 프로젝트는 이미 Tailwind 사용
   - 대안: 필요시 standalone CSS 버전 별도 제공 가능

## Implementation

### Package.json

```json
{
  "peerDependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "tailwindcss": "^3.0.0"
  }
}
```

### Exports

```json
{
  "exports": {
    ".": "./dist/index.js",
    "./styles": "./src/styles/main.css"
  }
}
```

사용자는 소스 CSS 파일을 import하고, 자신의 Tailwind 빌드 과정에서 처리합니다.

## User Setup

사용자는 다음 단계를 따릅니다:

1. **Tailwind 설치** (이미 있다면 skip)

```bash
npm install -D tailwindcss
```

2. **Tailwind 설정**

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

3. **스타일 import**

```tsx
import '@tw-calendar/calendar/styles';
```

## Comparison with Alternatives

### Alternative 1: Pre-compiled CSS (이전 방식)

**장점:**

- 사용자 설정 불필요
- Tailwind 몰라도 사용 가능

**단점:**

- 클래스 중복 (사용자 앱 + 라이브러리)
- 커스터마이징 제한적 (CSS variables만)
- 번들 크기 증가
- 불필요한 스타일 포함

### Alternative 2: CSS-in-JS

**장점:**

- 완전한 독립성
- 동적 스타일링

**단점:**

- 런타임 오버헤드
- 번들 크기 증가
- SSR 복잡도
- Tailwind의 DX 포기

### Alternative 3: Unstyled Components

**장점:**

- 최대 유연성
- 의존성 없음

**단점:**

- 사용자가 모든 스타일 작성
- 일관성 없음
- 개발 시간 증가

## Decision

**Peer Dependency 방식이 최선입니다.**

이유:

- Tailwind를 사용하는 현대적인 React 생태계와 일치
- shadcn, Radix UI, HeadlessUI 등 주요 라이브러리도 비슷한 접근
- 성능과 DX의 균형
- 커스터마이징 용이성

## Future Considerations

필요시 다음을 추가로 제공할 수 있습니다:

1. **Standalone CSS Build**

   - Tailwind 없는 사용자를 위한 pre-compiled 버전
   - `@tw-calendar/calendar/dist/standalone.css`

2. **CSS Modules**

   - CSS-in-JS 대안
   - Scoped styles

3. **Unstyled Version**
   - 완전히 unstyled headless 컴포넌트
   - `@tw-calendar/calendar-headless`

하지만 현재로서는 Tailwind peer dependency가 가장 실용적입니다.

## References

- [Tailwind CSS Best Practices](https://tailwindcss.com/docs/reusing-styles)
- [shadcn/ui Architecture](https://ui.shadcn.com/docs)
- [Radix UI Theming](https://www.radix-ui.com/themes/docs/overview/getting-started)
