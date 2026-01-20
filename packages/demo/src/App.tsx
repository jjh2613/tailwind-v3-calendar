import React, { useState } from 'react';
import {
  MonthView,
  WeekView,
  DayView,
  ResourceDayView,
  type CalendarEvent,
} from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles';
import { sampleEvents } from './data/sampleEvents';
import { sampleResources } from './data/sampleResources';
import { addMonths, addWeeks, addDays, subMonths, subWeeks, subDays } from 'date-fns';

type ViewType = 'month' | 'week' | 'day' | 'resource';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleEventClick = (event: CalendarEvent) => {
    alert(`Event clicked: ${event.title}\n${event.description || ''}`);
  };

  const handleDateClick = (date: Date, resourceId?: string) => {
    console.log('Date clicked:', date, resourceId);
  };

  const goToPrevious = () => {
    switch (currentView) {
      case 'month':
        setCurrentDate((prev) => subMonths(prev, 1));
        break;
      case 'week':
        setCurrentDate((prev) => subWeeks(prev, 1));
        break;
      case 'day':
      case 'resource':
        setCurrentDate((prev) => subDays(prev, 1));
        break;
    }
  };

  const goToNext = () => {
    switch (currentView) {
      case 'month':
        setCurrentDate((prev) => addMonths(prev, 1));
        break;
      case 'week':
        setCurrentDate((prev) => addWeeks(prev, 1));
        break;
      case 'day':
      case 'resource':
        setCurrentDate((prev) => addDays(prev, 1));
        break;
    }
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen bg-background text-foreground p-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">TW Calendar Demo</h1>
          <p className="text-muted-foreground">
            A flexible React calendar library with TypeScript and Tailwind CSS
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentView('month')}
              className={`px-4 py-2 rounded transition-colors ${
                currentView === 'month'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setCurrentView('week')}
              className={`px-4 py-2 rounded transition-colors ${
                currentView === 'week'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setCurrentView('day')}
              className={`px-4 py-2 rounded transition-colors ${
                currentView === 'day'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              Day
            </button>
            <button
              onClick={() => setCurrentView('resource')}
              className={`px-4 py-2 rounded transition-colors ${
                currentView === 'resource'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              Resource
            </button>
          </div>

          <div className="flex gap-2 items-center">
            <button
              onClick={goToPrevious}
              className="px-4 py-2 rounded bg-secondary hover:bg-secondary/80 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={goToToday}
              className="px-4 py-2 rounded bg-secondary hover:bg-secondary/80 transition-colors"
            >
              Today
            </button>
            <button
              onClick={goToNext}
              className="px-4 py-2 rounded bg-secondary hover:bg-secondary/80 transition-colors"
            >
              Next
            </button>
            <button
              onClick={toggleDarkMode}
              className="px-4 py-2 rounded bg-secondary hover:bg-secondary/80 transition-colors ml-4"
            >
              {isDarkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </div>

        {/* Calendar View */}
        <div className="bg-background border border-border rounded-lg p-6 shadow-lg">
          {currentView === 'month' && (
            <MonthView
              date={currentDate}
              events={sampleEvents}
              onEventClick={handleEventClick}
              onDateClick={handleDateClick}
              weekStartsOn={0}
              showWeekends={true}
            />
          )}

          {currentView === 'week' && (
            <WeekView
              date={currentDate}
              events={sampleEvents}
              onEventClick={handleEventClick}
              onDateClick={handleDateClick}
              weekStartsOn={0}
              showWeekends={true}
              startHour={8}
              endHour={18}
              slotDuration={30}
            />
          )}

          {currentView === 'day' && (
            <DayView
              date={currentDate}
              events={sampleEvents}
              onEventClick={handleEventClick}
              onDateClick={handleDateClick}
              startHour={8}
              endHour={18}
              slotDuration={30}
            />
          )}

          {currentView === 'resource' && (
            <ResourceDayView
              date={currentDate}
              events={sampleEvents}
              resources={sampleResources}
              onEventClick={handleEventClick}
              onDateClick={handleDateClick}
              startHour={8}
              endHour={18}
              slotDuration={30}
            />
          )}
        </div>

        {/* Usage Example */}
        <div className="mt-8 p-6 bg-muted rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Usage Example</h2>
          <pre className="bg-background p-4 rounded overflow-x-auto">
            <code>{`import { MonthView, CalendarEvent } from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles.css';

const events: CalendarEvent[] = [
  {
    id: '1',
    title: 'Meeting',
    start: new Date(),
    end: new Date(),
    color: '#3b82f6',
  },
];

function App() {
  return (
    <MonthView
      date={new Date()}
      events={events}
      onEventClick={(event) => console.log(event)}
      onDateClick={(date) => console.log(date)}
    />
  );
}`}</code>
          </pre>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">🎯 Independent Views</h3>
            <p className="text-muted-foreground">
              Each view (Month, Week, Day, Resource) is a standalone component
              that can be imported independently.
            </p>
          </div>
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">⚡ TypeScript First</h3>
            <p className="text-muted-foreground">
              Full TypeScript support with comprehensive type definitions for
              all components and utilities.
            </p>
          </div>
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">🎨 Tailwind Styling</h3>
            <p className="text-muted-foreground">
              Built with Tailwind CSS v3 with dark mode support and customizable
              themes.
            </p>
          </div>
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">📅 date-fns Powered</h3>
            <p className="text-muted-foreground">
              All date operations use date-fns for reliable and consistent date
              handling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
