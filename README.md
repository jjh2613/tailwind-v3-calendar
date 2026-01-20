# TW Calendar

A flexible, modern React calendar library built with TypeScript, Tailwind CSS, and date-fns.

## Features

- 🎯 **Independent View Components**: MonthView, WeekView, DayView, and ResourceDayView as standalone components
- ⚡ **TypeScript First**: Full TypeScript support with comprehensive type definitions
- 🎨 **Tailwind CSS v3**: Beautiful styling with dark mode support
- 📅 **date-fns Powered**: All date operations use date-fns for reliability
- 🔧 **Controlled Components**: Props-based API for full control
- 🚀 **Tree-shakeable**: Import only the components you need
- 📦 **ESM + CJS**: Supports both module formats

## Installation

```bash
npm install @tw-calendar/calendar
# or
yarn add @tw-calendar/calendar
# or
pnpm add @tw-calendar/calendar
```

### Prerequisites

This library requires Tailwind CSS v3.x as a peer dependency.

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Setup

### 1. Configure Tailwind

Add the library to your `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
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

### 2. Import Styles

```tsx
import '@tw-calendar/calendar/styles';
```

This imports the CSS variables and base styles. Alternatively, you can copy these to your global CSS.

## Quick Start

```tsx
import { useState } from 'react';
import { MonthView } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles';
import type { CalendarEvent } from '@tw-calendar/calendar';
import { format, addMonths, subMonths } from 'date-fns';

const events: CalendarEvent[] = [
  {
    id: '1',
    title: 'Team Meeting',
    start: new Date(2024, 0, 15, 9, 0),
    end: new Date(2024, 0, 15, 10, 0),
    color: '#3b82f6',
  },
];

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());

  return (
    <div>
      {/* Month Header - you control navigation */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
          Previous
        </button>
        <h2>{format(currentDate, 'MMMM yyyy')}</h2>
        <button onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
          Next
        </button>
      </div>

      {/* Calendar */}
      <MonthView
        date={currentDate}
        events={events}
        onEventClick={(event) => console.log(event)}
        onDateClick={(date) => console.log(date)}
      />
    </div>
  );
}
```

## Available Views

### MonthView

Display a full month calendar with events.

```tsx
import { MonthView } from '@tw-calendar/calendar';

<MonthView
  date={new Date()}
  events={events}
  onEventClick={handleEventClick}
  onDateClick={handleDateClick}
  weekStartsOn={0} // 0 = Sunday (default), 1 = Monday
  showWeekends={true}
  showWeekNumbers={false}
/>
```

**Props:**
- `weekStartsOn`: `0` (Sunday) or `1` (Monday) - Configure which day starts the week
- `showWeekends`: `boolean` - Show/hide weekend columns
- `showWeekNumbers`: `boolean` - Show/hide week numbers
- `components`: Custom component overrides (see [Customization Guide](./CUSTOMIZATION.md))

### WeekView

Display a week calendar with time slots.

```tsx
import { WeekView } from '@tw-calendar/calendar';

<WeekView
  date={new Date()}
  events={events}
  onEventClick={handleEventClick}
  onDateClick={handleDateClick}
  weekStartsOn={0}
  startHour={8}
  endHour={18}
  slotDuration={30}
/>
```

### DayView

Display a single day with time slots.

```tsx
import { DayView } from '@tw-calendar/calendar';

<DayView
  date={new Date()}
  events={events}
  onEventClick={handleEventClick}
  onDateClick={handleDateClick}
  startHour={8}
  endHour={18}
  slotDuration={30}
/>
```

### ResourceDayView

Display multiple resources (rooms, people, etc.) for a single day.

```tsx
import { ResourceDayView } from '@tw-calendar/calendar';

const resources = [
  { id: 'room-1', title: 'Conference Room A' },
  { id: 'room-2', title: 'Conference Room B' },
];

<ResourceDayView
  date={new Date()}
  events={events}
  resources={resources}
  onEventClick={handleEventClick}
  onDateClick={handleDateClick}
  startHour={8}
  endHour={18}
  slotDuration={30}
/>
```

## Event Format

```typescript
interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  resourceId?: string;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  description?: string;
  [key: string]: any; // Additional custom properties
}
```

### Multi-Day Events

Events that span multiple days are automatically displayed across all days they cover:

```tsx
const events = [
  // Single day event
  {
    id: '1',
    title: 'Meeting',
    start: new Date(2024, 0, 15, 10, 0),
    end: new Date(2024, 0, 15, 11, 0),
  },
  // Multi-day event (3 days)
  {
    id: '2',
    title: 'Conference',
    start: new Date(2024, 0, 20),
    end: new Date(2024, 0, 23),
    allDay: true,
    color: '#ef4444',
  },
  // Week-long event
  {
    id: '3',
    title: 'Sprint Week',
    start: new Date(2024, 0, 25),
    end: new Date(2024, 0, 31),
    allDay: true,
    color: '#3b82f6',
  },
];
```

Multi-day events will:
- Appear on all days they span
- Show visual indicators (▶ for start, ◀ for end, ━ for middle days)
- Be displayed with bold font for better visibility

## Resource Format

```typescript
interface CalendarResource {
  id: string;
  title: string;
  color?: string;
  [key: string]: any; // Additional custom properties
}
```

## Customization

### Styling

You can customize the theme in two ways:

**1. Override CSS Variables:**

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --border: 214.3 31.8% 91.4%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 47.4% 11.2%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;
  --radius: 0.5rem;
}
```

These variables control all colors and theming throughout the calendar.

**2. Extend Tailwind Config:**

Since the library uses your Tailwind setup, you can customize everything through `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#your-color',
          foreground: '#your-text-color',
        },
        // ... customize all theme colors
      },
      borderRadius: {
        lg: '1rem', // Change border radius
      },
    },
  },
};
```

### Dark Mode

Add the `dark` class to enable dark mode:

```tsx
<div className="dark">
  <MonthView {...props} />
</div>
```

## Advanced Usage

### Using Utility Functions

```tsx
import { dateUtils, eventUtils } from '@tw-calendar/calendar';

// Get month view days
const days = dateUtils.getMonthViewDays(new Date());

// Filter events in range
const filteredEvents = eventUtils.getEventsInRange(events, {
  start: new Date(),
  end: new Date(),
});
```

### Custom Hooks

```tsx
import { useCalendarEvents, useDateNavigation } from '@tw-calendar/calendar';

function MyCalendar() {
  const { currentDate, goToNext, goToPrevious, goToToday } = useDateNavigation(
    new Date(),
    'month'
  );

  const { events } = useCalendarEvents(allEvents, dateRange);

  return (
    <>
      <button onClick={goToPrevious}>Previous</button>
      <button onClick={goToToday}>Today</button>
      <button onClick={goToNext}>Next</button>
      <MonthView date={currentDate} events={events} />
    </>
  );
}
```

## Development

This is a monorepo using pnpm workspaces:

```bash
# Install dependencies
pnpm install

# Run demo app
pnpm dev

# Build library
pnpm build

# Build demo
pnpm build:demo
```

## Adding New Views

To add a new view component:

1. Create a new directory in `packages/calendar/src/views/YourView/`
2. Define view-specific props extending `BaseViewProps`
3. Implement the view using core utilities from `core/date/`, `core/events/`, etc.
4. Export from `packages/calendar/src/views/YourView/index.ts`
5. Add to main export in `packages/calendar/src/index.ts`

Example structure:

```
src/views/YourView/
  ├── YourView.tsx        # Main component
  ├── index.ts            # Export
  └── types.ts            # View-specific types (optional)
```

## Architecture

The library follows a clear separation of concerns:

```
src/
  ├── core/               # Business logic (date, events, resources)
  ├── views/              # View components (presentation)
  ├── components/         # Shared UI components
  ├── hooks/              # Reusable React hooks
  ├── types/              # TypeScript type definitions
  ├── utils/              # General utilities
  └── styles/             # Global styles
```

### Key Principles

- **View Independence**: Each view is self-contained and doesn't depend on other views
- **Logic Separation**: Business logic lives in `core/`, views only handle presentation
- **Composability**: Views compose smaller components from `components/`
- **Type Safety**: Comprehensive TypeScript types for all public APIs

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
