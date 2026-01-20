# Usage Examples

## Basic Examples

### Single Day Events

```tsx
import { MonthView } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles';

const events = [
  {
    id: '1',
    title: 'Team Meeting',
    start: new Date(2024, 0, 15, 10, 0),
    end: new Date(2024, 0, 15, 11, 0),
    color: '#3b82f6',
  },
  {
    id: '2',
    title: 'Lunch',
    start: new Date(2024, 0, 15, 12, 0),
    end: new Date(2024, 0, 15, 13, 0),
    color: '#10b981',
  },
];

function App() {
  return <MonthView date={new Date()} events={events} />;
}
```

### Multi-Day Events

```tsx
import { startOfDay, addDays } from 'date-fns';

const events = [
  // 3-day conference
  {
    id: '1',
    title: '🎪 Tech Conference',
    start: startOfDay(new Date(2024, 0, 20)),
    end: startOfDay(new Date(2024, 0, 23)),
    allDay: true,
    color: '#ef4444',
  },
  // Week-long sprint
  {
    id: '2',
    title: '🚀 Sprint Week',
    start: startOfDay(new Date(2024, 0, 25)),
    end: startOfDay(new Date(2024, 1, 1)),
    allDay: true,
    color: '#3b82f6',
  },
  // 2-day workshop
  {
    id: '3',
    title: '📚 Training Workshop',
    start: startOfDay(new Date(2024, 0, 18)),
    end: startOfDay(new Date(2024, 0, 20)),
    allDay: true,
    color: '#f59e0b',
  },
];

function App() {
  return <MonthView date={new Date(2024, 0, 1)} events={events} />;
}
```

## Advanced Examples

### Mixed Events (Single + Multi-Day)

```tsx
import { startOfDay, setHours, setMinutes, addDays } from 'date-fns';

const events = [
  // Regular timed event
  {
    id: '1',
    title: 'Morning Standup',
    start: setMinutes(setHours(new Date(), 9), 0),
    end: setMinutes(setHours(new Date(), 9), 30),
    color: '#3b82f6',
  },
  // Multi-day vacation
  {
    id: '2',
    title: '✈️ Vacation',
    start: startOfDay(addDays(new Date(), 5)),
    end: startOfDay(addDays(new Date(), 12)),
    allDay: true,
    color: '#14b8a6',
  },
  // Another timed event
  {
    id: '3',
    title: 'Client Call',
    start: setMinutes(setHours(new Date(), 14), 0),
    end: setMinutes(setHours(new Date(), 15), 0),
    color: '#f59e0b',
  },
];
```

### Resource Calendar with Multi-Day Events

```tsx
const resources = [
  { id: 'room-1', title: 'Conference Room A' },
  { id: 'room-2', title: 'Conference Room B' },
];

const events = [
  // Room booking for multiple days
  {
    id: '1',
    title: 'Setup for Conference',
    start: startOfDay(new Date(2024, 0, 15)),
    end: startOfDay(new Date(2024, 0, 18)),
    allDay: true,
    resourceId: 'room-1',
    color: '#ef4444',
  },
  // Regular meeting
  {
    id: '2',
    title: 'Team Meeting',
    start: setMinutes(setHours(new Date(), 10), 0),
    end: setMinutes(setHours(new Date(), 11), 0),
    resourceId: 'room-2',
    color: '#3b82f6',
  },
];

function App() {
  return (
    <ResourceDayView
      date={new Date()}
      events={events}
      resources={resources}
    />
  );
}
```

## Event Handling

### Click Handlers

```tsx
function App() {
  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
    alert(`${event.title}\n${event.description || ''}`);
  };

  const handleDateClick = (date) => {
    console.log('Date clicked:', date);
    // Open create event modal
  };

  return (
    <MonthView
      date={new Date()}
      events={events}
      onEventClick={handleEventClick}
      onDateClick={handleDateClick}
    />
  );
}
```

### Date Range Changes

```tsx
function App() {
  const [dateRange, setDateRange] = useState({ start: null, end: null });

  const handleDateRangeChange = (start, end) => {
    setDateRange({ start, end });
    // Fetch events for this range
    fetchEvents(start, end);
  };

  return (
    <MonthView
      date={new Date()}
      events={events}
      onDateRangeChange={handleDateRangeChange}
    />
  );
}
```

## Styling Examples

### Custom Colors

```tsx
const events = [
  {
    id: '1',
    title: 'Important Meeting',
    start: new Date(),
    end: new Date(),
    backgroundColor: '#fecaca', // Light red
    borderColor: '#dc2626',     // Dark red
    textColor: '#7f1d1d',       // Very dark red
  },
];
```

### Custom Theme

```css
/* Override CSS variables */
:root {
  --primary: 220 90% 50%;
  --primary-foreground: 0 0% 100%;
  --border: 220 13% 91%;
  --muted: 220 13% 95%;
  --muted-foreground: 220 9% 46%;
}
```

## Complete Example with State Management

```tsx
import { useState } from 'react';
import { MonthView, WeekView, DayView } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles';
import { addMonths, subMonths } from 'date-fns';

type ViewType = 'month' | 'week' | 'day';

function Calendar() {
  const [view, setView] = useState<ViewType>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([
    {
      id: '1',
      title: 'Team Meeting',
      start: new Date(2024, 0, 15, 10, 0),
      end: new Date(2024, 0, 15, 11, 0),
      color: '#3b82f6',
    },
    {
      id: '2',
      title: 'Conference Week',
      start: new Date(2024, 0, 20),
      end: new Date(2024, 0, 27),
      allDay: true,
      color: '#ef4444',
    },
  ]);

  const goToPrevious = () => {
    if (view === 'month') {
      setCurrentDate(subMonths(currentDate, 1));
    }
    // Add week/day navigation...
  };

  const goToNext = () => {
    if (view === 'month') {
      setCurrentDate(addMonths(currentDate, 1));
    }
    // Add week/day navigation...
  };

  const handleEventClick = (event) => {
    alert(`Event: ${event.title}`);
  };

  const handleDateClick = (date) => {
    // Open create event dialog
    const newEvent = {
      id: String(Date.now()),
      title: 'New Event',
      start: date,
      end: date,
    };
    setEvents([...events, newEvent]);
  };

  return (
    <div>
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => setView('month')}>Month</button>
        <button onClick={() => setView('week')}>Week</button>
        <button onClick={() => setView('day')}>Day</button>
        <button onClick={goToPrevious}>Previous</button>
        <button onClick={() => setCurrentDate(new Date())}>Today</button>
        <button onClick={goToNext}>Next</button>
      </div>

      {/* Calendar */}
      {view === 'month' && (
        <MonthView
          date={currentDate}
          events={events}
          onEventClick={handleEventClick}
          onDateClick={handleDateClick}
        />
      )}
      {view === 'week' && (
        <WeekView
          date={currentDate}
          events={events}
          onEventClick={handleEventClick}
        />
      )}
      {view === 'day' && (
        <DayView
          date={currentDate}
          events={events}
          onEventClick={handleEventClick}
        />
      )}
    </div>
  );
}
```

## Integration Examples

### With React Query

```tsx
import { useQuery } from '@tanstack/react-query';
import { MonthView } from '@tw-calendar/calendar';

function Calendar() {
  const { data: events = [] } = useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  });

  return <MonthView date={new Date()} events={events} />;
}
```

### With Redux

```tsx
import { useSelector, useDispatch } from 'react-redux';
import { MonthView } from '@tw-calendar/calendar';

function Calendar() {
  const events = useSelector((state) => state.calendar.events);
  const dispatch = useDispatch();

  const handleEventClick = (event) => {
    dispatch(selectEvent(event));
  };

  return (
    <MonthView
      date={new Date()}
      events={events}
      onEventClick={handleEventClick}
    />
  );
}
```

### With Form Libraries

```tsx
import { useForm } from 'react-hook-form';
import { MonthView } from '@tw-calendar/calendar';

function Calendar() {
  const { setValue } = useForm();

  const handleDateClick = (date) => {
    setValue('eventDate', date);
    // Open form modal
  };

  return (
    <MonthView
      date={new Date()}
      events={events}
      onDateClick={handleDateClick}
    />
  );
}
```

## Tips

### Performance with Many Events

```tsx
// Use useMemo for large event lists
const filteredEvents = useMemo(() => {
  return events.filter(event => {
    // Your filtering logic
    return event.category === selectedCategory;
  });
}, [events, selectedCategory]);

<MonthView date={date} events={filteredEvents} />
```

### Responsive Design

```tsx
<MonthView
  date={date}
  events={events}
  className="w-full"
  height="calc(100vh - 200px)"
  showWeekends={window.innerWidth > 768}
/>
```

### Loading States

```tsx
function Calendar() {
  const { data: events, isLoading } = useQuery(['events'], fetchEvents);

  if (isLoading) {
    return <div>Loading calendar...</div>;
  }

  return <MonthView date={new Date()} events={events || []} />;
}
```
