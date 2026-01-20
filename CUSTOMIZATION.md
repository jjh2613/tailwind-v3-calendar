# Customization Guide

## Overview

TW Calendar allows you to customize the appearance and behavior of calendar components by providing your own component implementations. This guide shows you how to customize the MonthView component.

## MonthView Customization

The MonthView component accepts a `components` prop that allows you to replace default components with your own.

### Available Components

| Component        | Type                                       | Description                                         |
| ---------------- | ------------------------------------------ | --------------------------------------------------- |
| `WeekDayHeader`  | `React.ComponentType<WeekDayHeaderProps>`  | Week day header (Mon, Tue, etc.)                    |
| `DayCell`        | `React.ComponentType<DayCellProps>`        | The day cell container (wrapper for the entire day) |
| `DateHeader`     | `React.ComponentType<DateHeaderProps>`     | The date header cell (shows the day number)         |
| `AllDayEventBar` | `React.ComponentType<AllDayEventBarProps>` | Multi-day event bar                                 |
| `TimedEvent`     | `React.ComponentType<TimedEventProps>`     | Timed event item                                    |
| `MoreIndicator`  | `React.ComponentType<MoreIndicatorProps>`  | "+X more" indicator                                 |

## Type Definitions

```typescript
import type {
  WeekDayHeaderProps,
  DayCellProps,
  DateHeaderProps,
  AllDayEventBarProps,
  MoreIndicatorProps,
  MonthViewComponents,
  CalendarEvent,
} from '@tw-calendar/calendar';

interface WeekDayHeaderProps {
  day: string;
  dayIndex: number;
  isLastCol: boolean;
}

interface DayCellProps {
  date: Date;
  isToday: boolean;
  isCurrentMonth: boolean;
  isLastCol: boolean;
  children: React.ReactNode;
}

interface DateHeaderProps {
  date: Date;
  isToday: boolean;
  isCurrentMonth: boolean;
  onClick?: () => void;
}

interface AllDayEventBarProps {
  event: CalendarEvent;
  span: number;
  endsInWeek: boolean;
  width: string;
  onClick?: (event: CalendarEvent) => void;
}

interface MoreIndicatorProps {
  count: number;
  onClick?: () => void;
}

interface TimedEventProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  showTime?: boolean;
}
```

## Examples

### Custom Week Day Header

Customize the week day header (Mon, Tue, Wed, etc.):

```tsx
import { type WeekDayHeaderProps } from '@tw-calendar/calendar';

const CustomWeekDayHeader: React.FC<WeekDayHeaderProps> = ({ day, dayIndex, isLastCol }) => {
  const isWeekend = dayIndex === 0 || dayIndex === 6;

  return (
    <div
      className={`
        text-center py-3 font-bold text-sm uppercase tracking-wider
        border-r border-b
        ${isLastCol ? 'border-r-0' : ''}
        ${isWeekend ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-700'}
      `}
    >
      {day.slice(0, 3)} {/* Show only first 3 letters */}
    </div>
  );
};

// Usage
<MonthView
  date={new Date()}
  events={events}
  components={{
    WeekDayHeader: CustomWeekDayHeader,
  }}
/>;
```

### Custom Day Cell

Customize the entire day cell container - perfect for changing borders, background colors, hover effects, etc.

```tsx
import { type DayCellProps } from '@tw-calendar/calendar';

const CustomDayCell: React.FC<DayCellProps> = ({
  date,
  isToday,
  isCurrentMonth,
  isLastCol,
  children,
}) => {
  return (
    <div
      className={`
        border border-gray-200 rounded-lg overflow-hidden
        transition-all duration-200
        hover:shadow-lg hover:scale-[1.02]
        ${!isCurrentMonth ? 'bg-gray-50 opacity-60' : 'bg-white'}
        ${isToday ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
        ${isLastCol ? '' : 'mr-2'}
      `}
    >
      {children}
    </div>
  );
};

// Usage
<MonthView
  date={new Date()}
  events={events}
  components={{
    DayCell: CustomDayCell,
  }}
/>;
```

### Custom Date Header

```tsx
import { MonthView, type DateHeaderProps } from '@tw-calendar/calendar';

const CustomDateHeader: React.FC<DateHeaderProps> = ({
  date,
  isToday,
  isCurrentMonth,
  onClick,
}) => {
  return (
    <div
      className={`
        h-10 p-2 flex flex-col items-center justify-center cursor-pointer
        ${!isCurrentMonth ? 'opacity-30' : ''}
        ${isToday ? 'bg-blue-500 text-white rounded-full' : 'hover:bg-gray-100'}
      `}
      onClick={onClick}
    >
      <div className="text-xs font-bold">{date.getDate()}</div>
      {isToday && <div className="text-[8px]">Today</div>}
    </div>
  );
};

// Usage
<MonthView
  date={new Date()}
  events={events}
  components={{
    DateHeader: CustomDateHeader,
  }}
/>;
```

### Custom All-Day Event Bar

```tsx
import { type AllDayEventBarProps } from '@tw-calendar/calendar';

const CustomAllDayEventBar: React.FC<AllDayEventBarProps> = ({
  event,
  width,
  endsInWeek,
  onClick,
}) => {
  const roundedClass = endsInWeek ? 'rounded-lg' : 'rounded-l-lg';

  return (
    <div
      className="h-6 flex cursor-pointer overflow-visible relative"
      style={{
        width,
        minWidth: width,
        zIndex: 10,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(event);
      }}
    >
      <div
        className={`
          h-full w-full px-3 py-1 text-xs font-semibold 
          flex items-center gap-2 shadow-sm
          ${roundedClass}
        `}
        style={{
          backgroundColor: event.color || '#3b82f6',
          color: 'white',
        }}
      >
        <span className="truncate">{event.title}</span>
        {event.description && <span className="text-[10px] opacity-75">ℹ️</span>}
      </div>
    </div>
  );
};

// Usage
<MonthView
  date={new Date()}
  events={events}
  components={{
    AllDayEventBar: CustomAllDayEventBar,
  }}
/>;
```

### Custom Timed Event

```tsx
import { type CalendarEvent } from '@tw-calendar/calendar';
import { format } from 'date-fns';

interface TimedEventProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  showTime?: boolean;
}

const CustomTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, showTime = true }) => {
  return (
    <div
      className="px-2 py-1 rounded border-l-4 cursor-pointer hover:shadow-md transition-shadow"
      style={{
        borderColor: event.color || '#3b82f6',
        backgroundColor: event.color ? `${event.color}15` : '#eff6ff',
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(event);
      }}
    >
      <div className="text-xs font-semibold" style={{ color: event.color }}>
        {event.title}
      </div>
      {showTime && (
        <div className="text-[10px] text-gray-500 mt-0.5">{format(event.start, 'h:mm a')}</div>
      )}
    </div>
  );
};

// Usage
<MonthView
  date={new Date()}
  events={events}
  components={{
    TimedEvent: CustomTimedEvent,
  }}
/>;
```

### Custom More Indicator

```tsx
import { type MoreIndicatorProps } from '@tw-calendar/calendar';

const CustomMoreIndicator: React.FC<MoreIndicatorProps> = ({ count, onClick }) => {
  return (
    <button
      className="w-full mt-1 px-2 py-1 text-xs font-medium text-blue-600 
                 hover:bg-blue-50 rounded transition-colors"
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      View {count} more event{count > 1 ? 's' : ''} →
    </button>
  );
};

// Usage
<MonthView
  date={new Date()}
  events={events}
  components={{
    MoreIndicator: CustomMoreIndicator,
  }}
/>;
```

### Complete Custom Example

```tsx
import { MonthView, type MonthViewComponents, type CalendarEvent } from '@tw-calendar/calendar';

const customComponents: MonthViewComponents = {
  WeekDayHeader: CustomWeekDayHeader,
  DayCell: CustomDayCell,
  DateHeader: CustomDateHeader,
  AllDayEventBar: CustomAllDayEventBar,
  TimedEvent: CustomTimedEvent,
  MoreIndicator: CustomMoreIndicator,
};

function MyCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const handleEventClick = (event: CalendarEvent) => {
    console.log('Event clicked:', event);
  };

  const handleDateClick = (date: Date) => {
    console.log('Date clicked:', date);
  };

  return (
    <div>
      {/* External Header - you control this */}
      <div className="flex items-center justify-between mb-4 p-4 bg-white border-b">
        <button
          onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          className="px-4 py-2 rounded hover:bg-gray-100"
        >
          Previous
        </button>
        <h2 className="text-2xl font-bold">{format(currentDate, 'MMMM yyyy')}</h2>
        <button
          onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          className="px-4 py-2 rounded hover:bg-gray-100"
        >
          Next
        </button>
      </div>

      {/* Calendar */}
      <MonthView
        date={currentDate}
        events={events}
        onEventClick={handleEventClick}
        onDateClick={handleDateClick}
        components={customComponents}
        weekStartsOn={0}
        showWeekends={true}
      />
    </div>
  );
}
```

## Styling Tips

### Using Tailwind CSS

All custom components can use Tailwind CSS classes for styling. Make sure your Tailwind configuration includes the library in the content array:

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

### CSS Variables

You can use CSS variables defined in the library's theme:

```css
/* Your component */
.my-custom-event {
  background-color: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  border-color: hsl(var(--border));
}
```

### Conditional Styling

Use props to apply conditional styling:

```tsx
const CustomDateHeader: React.FC<DateHeaderProps> = ({ date, isToday, isCurrentMonth }) => {
  return (
    <div
      className={cn(
        'h-8 p-2',
        isToday && 'bg-primary text-primary-foreground',
        !isCurrentMonth && 'text-muted-foreground opacity-50'
      )}
    >
      {date.getDate()}
    </div>
  );
};
```

## Default Components

If you only want to customize some components, you can selectively override them. The library will use default components for any you don't provide:

```tsx
<MonthView
  date={new Date()}
  events={events}
  components={{
    // Only customize the DateHeader, use defaults for everything else
    DateHeader: CustomDateHeader,
  }}
/>
```

## Best Practices

1. **Preserve onClick handlers**: Make sure to call the `onClick` handlers provided in props to maintain interactivity.

2. **Handle stopPropagation**: Use `e.stopPropagation()` in event handlers to prevent clicks from bubbling to parent elements.

3. **Maintain accessibility**: Add appropriate ARIA labels and keyboard navigation support.

4. **Responsive design**: Use responsive Tailwind classes to ensure components work on all screen sizes.

5. **Performance**: Avoid heavy computations in render functions. Use `useMemo` or `useCallback` when needed.

## Troubleshooting

### Component not rendering

Make sure you're passing the correct type:

```tsx
// ✅ Good
const MyComponent: React.FC<DateHeaderProps> = (props) => { ... };

// ❌ Bad
const MyComponent = (props: any) => { ... };
```

### Styles not applying

Ensure your Tailwind configuration includes the library path and you've imported the library styles:

```tsx
import '@tw-calendar/calendar/styles';
```

### TypeScript errors

Import types from the library:

```tsx
import type {
  DateHeaderProps,
  AllDayEventBarProps,
  MonthViewComponents,
} from '@tw-calendar/calendar';
```
