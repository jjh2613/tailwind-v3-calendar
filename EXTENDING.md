# Extending TW Calendar

This guide explains how to add new views or customize existing functionality.

## Adding a New View Component

### Step 1: Define Types

Create or extend types in `packages/calendar/src/types/index.ts`:

```typescript
export interface YourViewProps extends BaseViewProps {
  // Add view-specific props
  customOption?: boolean;
  startTime?: number;
}
```

### Step 2: Create View Directory

```
packages/calendar/src/views/YourView/
├── YourView.tsx
└── index.ts
```

### Step 3: Implement the View

```tsx
// YourView.tsx
import React, { useMemo, useEffect } from 'react';
import type { YourViewProps } from '@/types';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { cn } from '@/utils/cn';

// Import date utilities
import {
  getDayDateRange,
  formatDate,
} from '@/core/date/utils';

// Import event utilities
import { getEventsForDay } from '@/core/events/utils';

export const YourView: React.FC<YourViewProps> = ({
  date,
  events = [],
  onEventClick,
  onDateClick,
  onDateRangeChange,
  className,
  height,
  locale,
  customOption = false,
}) => {
  // Calculate date range for this view
  const dateRange = useMemo(() => {
    return getDayDateRange(date);
  }, [date]);

  // Filter events using the hook
  const { filteredEvents } = useCalendarEvents(events, dateRange);

  // Notify parent of date range changes
  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange, onDateRangeChange]);

  // Your view logic here
  // Use core utilities for calculations
  // Use existing components for UI

  return (
    <div
      className={cn('tw-calendar tw-calendar-your-view', className)}
      style={{ height }}
    >
      {/* Your view implementation */}
    </div>
  );
};
```

### Step 4: Export the View

```typescript
// index.ts
export { YourView } from './YourView';
```

### Step 5: Add to Main Exports

```typescript
// packages/calendar/src/index.ts
export { YourView } from './views/YourView';
export type { YourViewProps } from './types';
```

## Using Core Utilities

### Date Utilities

All date operations should use utilities from `core/date/utils.ts`:

```typescript
import {
  getMonthViewDays,
  getWeekViewDays,
  generateTimeSlots,
  formatDate,
  isDateToday,
  navigateNext,
  navigatePrevious,
} from '@/core/date/utils';

// Example: Get days for a month
const days = getMonthViewDays(new Date(), 0); // 0 = Sunday start

// Example: Generate time slots
const slots = generateTimeSlots(new Date(), 8, 18, 30);
```

### Event Utilities

Use utilities from `core/events/utils.ts`:

```typescript
import {
  getEventsInRange,
  getEventsForDay,
  sortEventsByStart,
  getAllDayEvents,
  getTimedEvents,
  calculateEventLayout,
} from '@/core/events/utils';

// Example: Get events for a specific day
const dayEvents = getEventsForDay(allEvents, new Date());

// Example: Separate all-day and timed events
const allDay = getAllDayEvents(dayEvents);
const timed = getTimedEvents(dayEvents);
```

### Resource Utilities

Use utilities from `core/resources/utils.ts`:

```typescript
import {
  getResourceById,
  groupEventsByResource,
  getUnassignedEvents,
} from '@/core/resources/utils';

// Example: Group events by resource
const grouped = groupEventsByResource(events, resources);
```

## Creating Custom Components

### Reusable UI Components

Place shared components in `packages/calendar/src/components/`:

```tsx
// MyComponent.tsx
import React from 'react';
import { cn } from '@/utils/cn';

interface MyComponentProps {
  className?: string;
  // ... other props
}

export const MyComponent: React.FC<MyComponentProps> = ({
  className,
}) => {
  return (
    <div className={cn('base-classes', className)}>
      {/* Component content */}
    </div>
  );
};
```

### Styling Guidelines

1. **Use Tailwind Classes**: Prefer Tailwind utility classes
2. **Use Design Tokens**: Leverage CSS custom properties
3. **Support Dark Mode**: Use `dark:` variants
4. **Allow Customization**: Accept `className` prop

```tsx
<div
  className={cn(
    'tw-calendar-cell',        // Base class
    'border border-border',     // Design tokens
    'dark:bg-gray-800',        // Dark mode
    className                   // User override
  )}
>
```

## Adding Custom Hooks

Place hooks in `packages/calendar/src/hooks/`:

```typescript
// useYourHook.ts
import { useState, useCallback } from 'react';

export function useYourHook(initialValue: any) {
  const [state, setState] = useState(initialValue);

  const action = useCallback(() => {
    // Your hook logic
  }, []);

  return {
    state,
    action,
  };
}
```

Export from `hooks/index.ts`:

```typescript
export { useYourHook } from './useYourHook';
```

## Adding Utility Functions

Place utilities in appropriate `core/` directories:

```typescript
// core/date/yourUtils.ts
import { /* date-fns functions */ } from 'date-fns';

export function yourDateUtility(date: Date): Date {
  // Use only date-fns for date operations
  return /* result */;
}
```

## Testing Your View

1. **Add to Demo App**:

```tsx
// packages/demo/src/App.tsx
import { YourView } from '@tw-calendar/calendar';

// Add button in controls
<button onClick={() => setCurrentView('your-view')}>
  Your View
</button>

// Add view rendering
{currentView === 'your-view' && (
  <YourView
    date={currentDate}
    events={sampleEvents}
    onEventClick={handleEventClick}
    onDateClick={handleDateClick}
  />
)}
```

2. **Build and Test**:

```bash
# Build library
pnpm --filter @tw-calendar/calendar build

# Run demo
pnpm dev
```

## Best Practices

### Separation of Concerns

- **Views**: Only presentation and composition
- **Core**: All business logic and calculations
- **Components**: Reusable UI elements
- **Hooks**: Reusable React logic

### Type Safety

- Export all public types
- Use strict TypeScript
- Provide JSDoc comments for complex types

### Performance

- Use `useMemo` for expensive calculations
- Use `useCallback` for event handlers
- Avoid unnecessary re-renders

### Accessibility

- Use semantic HTML
- Add ARIA labels where needed
- Support keyboard navigation

### Documentation

- Add JSDoc comments to public APIs
- Update README with usage examples
- Add examples to demo app

## Example: Custom Quarter View

Here's a complete example of adding a custom QuarterView:

```typescript
// 1. Define type
export interface QuarterViewProps extends BaseViewProps {
  startMonth?: number; // 0-11
}

// 2. Implement view
export const QuarterView: React.FC<QuarterViewProps> = ({
  date,
  events = [],
  startMonth = 0,
  ...props
}) => {
  const dateRange = useMemo(() => {
    const start = startOfMonth(setMonth(date, startMonth));
    const end = endOfMonth(addMonths(start, 2));
    return { start, end };
  }, [date, startMonth]);

  const { filteredEvents } = useCalendarEvents(events, dateRange);

  // Render 3 months in a grid
  return (
    <div className="grid grid-cols-3 gap-4">
      {[0, 1, 2].map((offset) => {
        const monthDate = addMonths(
          setMonth(date, startMonth),
          offset
        );
        return (
          <div key={offset}>
            {/* Render mini month */}
          </div>
        );
      })}
    </div>
  );
};

// 3. Export
export { QuarterView } from './views/QuarterView';
export type { QuarterViewProps } from './types';
```

## Questions?

If you have questions about extending the library, please:
1. Check existing view implementations
2. Review core utility functions
3. Open an issue on GitHub
