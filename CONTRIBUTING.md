# Contributing to TW Calendar

Thank you for your interest in contributing to TW Calendar!

## Development Setup

1. Clone the repository
2. Install dependencies:

```bash
pnpm install
```

3. Run the demo app:

```bash
pnpm dev
```

## Project Structure

```
tw-calendar/
├── packages/
│   ├── calendar/          # Main library
│   │   ├── src/
│   │   │   ├── core/      # Business logic
│   │   │   ├── views/     # View components
│   │   │   ├── components/# UI components
│   │   │   ├── hooks/     # React hooks
│   │   │   ├── types/     # TypeScript types
│   │   │   └── utils/     # Utilities
│   │   └── package.json
│   └── demo/              # Demo application
│       ├── src/
│       └── package.json
├── package.json           # Root package
└── pnpm-workspace.yaml
```

## Development Guidelines

### Code Style

- Use TypeScript for all code
- Follow existing code formatting
- Use meaningful variable and function names
- Add JSDoc comments for public APIs

### Component Guidelines

1. **View Components**:

   - Should extend `BaseViewProps`
   - Should use core utilities for logic
   - Should only handle presentation
   - Must be independently importable

2. **Business Logic**:

   - Should live in `core/` directory
   - Should be pure functions
   - Should use only date-fns for date operations
   - Should be well-tested

3. **Styling**:
   - Use Tailwind CSS classes
   - Use CSS custom properties for theming
   - Support dark mode with `dark:` variants
   - Avoid CSS-in-JS

### Adding a New View

1. Create directory structure:

```
src/views/YourView/
├── YourView.tsx
└── index.ts
```

2. Define props interface:

```typescript
export interface YourViewProps extends BaseViewProps {
  // Your specific props
}
```

3. Implement component:

```tsx
export const YourView: React.FC<YourViewProps> = (props) => {
  // Use core utilities for logic
  // Use existing components for UI
  // Keep it focused on presentation
};
```

4. Export from main index:

```typescript
// src/index.ts
export { YourView } from './views/YourView';
export type { YourViewProps } from './types';
```

### Testing

Before submitting:

1. Build the library:

```bash
pnpm build
```

2. Test in the demo app:

```bash
pnpm dev
```

3. Check for TypeScript errors:

```bash
cd packages/calendar
pnpm type-check
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Update documentation if needed
6. Submit a pull request

## Questions?

Feel free to open an issue for any questions or discussions.
