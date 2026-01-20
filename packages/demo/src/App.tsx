import { useState, useMemo } from 'react';
import {
  MonthView,
  WeekView,
  DayView,
  ResourceDayView,
  type CalendarEvent,
  type MonthViewComponents,
  type WeekViewComponents,
  type DayViewComponents,
  type ResourceDayViewComponents,
} from '@tw-calendar/calendar';
import '@tw-calendar/calendar/styles';
import { sampleEvents } from './data/sampleEvents';
import { sampleResources } from './data/sampleResources';
import { addMonths, addWeeks, addDays, subMonths, subWeeks, subDays, format } from 'date-fns';
import {
  CustomWeekDayHeader,
  CustomDayCell,
  CustomDateHeader,
  CustomAllDayEventBar,
  CustomTimedEvent,
  CustomMoreIndicator,
  CustomWeekViewDayHeader,
  CustomWeekTimedEvent,
  CustomTimeLabel,
  CustomDayAllDayEvent,
  CustomDayTimedEvent,
  CustomDayTimeLabel,
  CustomResourceHeader,
  CustomResourceAllDayEvent,
  CustomResourceTimedEvent,
  CustomResourceTimeLabel,
} from './components/CustomComponents';

type ViewType = 'month' | 'week' | 'day' | 'resource';

interface CustomizationState {
  // MonthView
  useCustomWeekDayHeader: boolean;
  useCustomDayCell: boolean;
  useCustomDateHeader: boolean;
  useCustomAllDayEventBar: boolean;
  useCustomTimedEvent: boolean;
  useCustomMoreIndicator: boolean;
  // WeekView
  useCustomWeekViewDayHeader: boolean;
  useCustomWeekViewTimedEvent: boolean;
  useCustomTimeLabel: boolean;
  // DayView
  useCustomDayAllDayEvent: boolean;
  useCustomDayTimedEvent: boolean;
  useCustomDayTimeLabel: boolean;
  // ResourceDayView
  useCustomResourceHeader: boolean;
  useCustomResourceAllDayEvent: boolean;
  useCustomResourceTimedEvent: boolean;
  useCustomResourceTimeLabel: boolean;
}

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showCustomizationPanel, setShowCustomizationPanel] = useState(true);

  const [customizations, setCustomizations] = useState<CustomizationState>({
    // MonthView
    useCustomWeekDayHeader: false,
    useCustomDayCell: false,
    useCustomDateHeader: false,
    useCustomAllDayEventBar: false,
    useCustomTimedEvent: false,
    useCustomMoreIndicator: false,
    // WeekView
    useCustomWeekViewDayHeader: false,
    useCustomWeekViewTimedEvent: false,
    useCustomTimeLabel: false,
    // DayView
    useCustomDayAllDayEvent: false,
    useCustomDayTimedEvent: false,
    useCustomDayTimeLabel: false,
    // ResourceDayView
    useCustomResourceHeader: false,
    useCustomResourceAllDayEvent: false,
    useCustomResourceTimedEvent: false,
    useCustomResourceTimeLabel: false,
  });

  // Build custom components object based on current customizations
  const customComponents: MonthViewComponents = useMemo(() => {
    const components: MonthViewComponents = {};

    if (customizations.useCustomWeekDayHeader) {
      components.WeekDayHeader = CustomWeekDayHeader;
    }
    if (customizations.useCustomDayCell) {
      components.DayCell = CustomDayCell;
    }
    if (customizations.useCustomDateHeader) {
      components.DateHeader = CustomDateHeader;
    }
    if (customizations.useCustomAllDayEventBar) {
      components.AllDayEventBar = CustomAllDayEventBar;
    }
    if (customizations.useCustomTimedEvent) {
      components.TimedEvent = CustomTimedEvent;
    }
    if (customizations.useCustomMoreIndicator) {
      components.MoreIndicator = CustomMoreIndicator;
    }

    return components;
  }, [customizations]);

  // Build WeekView custom components
  const weekViewCustomComponents: WeekViewComponents = useMemo(() => {
    const components: WeekViewComponents = {};

    if (customizations.useCustomWeekViewDayHeader) {
      components.WeekDayHeader = CustomWeekViewDayHeader;
    }
    if (customizations.useCustomWeekViewTimedEvent) {
      components.TimedEvent = CustomWeekTimedEvent;
    }
    if (customizations.useCustomTimeLabel) {
      components.TimeLabel = CustomTimeLabel;
    }
    if (customizations.useCustomAllDayEventBar) {
      components.AllDayEventBar = CustomAllDayEventBar;
    }

    return components;
  }, [customizations]);

  // Build DayView custom components
  const dayViewCustomComponents: DayViewComponents = useMemo(() => {
    const components: DayViewComponents = {};

    if (customizations.useCustomDayAllDayEvent) {
      components.AllDayEvent = CustomDayAllDayEvent;
    }
    if (customizations.useCustomDayTimedEvent) {
      components.TimedEvent = CustomDayTimedEvent;
    }
    if (customizations.useCustomDayTimeLabel) {
      components.TimeLabel = CustomDayTimeLabel;
    }

    return components;
  }, [customizations]);

  // Build ResourceDayView custom components
  const resourceDayViewCustomComponents: ResourceDayViewComponents = useMemo(() => {
    const components: ResourceDayViewComponents = {};

    if (customizations.useCustomResourceHeader) {
      components.ResourceHeader = CustomResourceHeader;
    }
    if (customizations.useCustomResourceAllDayEvent) {
      components.AllDayEvent = CustomResourceAllDayEvent;
    }
    if (customizations.useCustomResourceTimedEvent) {
      components.TimedEvent = CustomResourceTimedEvent;
    }
    if (customizations.useCustomResourceTimeLabel) {
      components.TimeLabel = CustomResourceTimeLabel;
    }

    return components;
  }, [customizations]);

  const handleEventClick = (event: CalendarEvent) => {
    alert(`Event clicked: ${event.title}\n${event.description || ''}`);
  };

  const handleDateClick = (date: Date, resourceId?: string) => {
    console.log('Date clicked:', date, resourceId);
  };

  const toggleCustomization = (key: keyof CustomizationState) => {
    setCustomizations((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetCustomizations = () => {
    setCustomizations({
      // MonthView
      useCustomWeekDayHeader: false,
      useCustomDayCell: false,
      useCustomDateHeader: false,
      useCustomAllDayEventBar: false,
      useCustomTimedEvent: false,
      useCustomMoreIndicator: false,
      // WeekView
      useCustomWeekViewDayHeader: false,
      useCustomWeekViewTimedEvent: false,
      useCustomTimeLabel: false,
      // DayView
      useCustomDayAllDayEvent: false,
      useCustomDayTimedEvent: false,
      useCustomDayTimeLabel: false,
      // ResourceDayView
      useCustomResourceHeader: false,
      useCustomResourceAllDayEvent: false,
      useCustomResourceTimedEvent: false,
      useCustomResourceTimeLabel: false,
    });
  };

  const enableAllCustomizations = () => {
    setCustomizations({
      // MonthView
      useCustomWeekDayHeader: true,
      useCustomDayCell: true,
      useCustomDateHeader: true,
      useCustomAllDayEventBar: true,
      useCustomTimedEvent: true,
      useCustomMoreIndicator: true,
      // WeekView
      useCustomWeekViewDayHeader: true,
      useCustomWeekViewTimedEvent: true,
      useCustomTimeLabel: true,
      // DayView
      useCustomDayAllDayEvent: true,
      useCustomDayTimedEvent: true,
      useCustomDayTimeLabel: true,
      // ResourceDayView
      useCustomResourceHeader: true,
      useCustomResourceAllDayEvent: true,
      useCustomResourceTimedEvent: true,
      useCustomResourceTimeLabel: true,
    });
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

        {/* Month Header - External Control */}
        {currentView === 'month' && (
          <div className="mb-6 p-6 bg-white dark:bg-gray-800 border border-border rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <button
                onClick={goToPrevious}
                className="px-4 py-2 rounded bg-secondary hover:bg-secondary/80 transition-colors"
              >
                ← Previous
              </button>
              <h2 className="text-3xl font-bold text-center">{format(currentDate, 'MMMM yyyy')}</h2>
              <button
                onClick={goToNext}
                className="px-4 py-2 rounded bg-secondary hover:bg-secondary/80 transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Customization Panel */}
        <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border border-border rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold flex items-center gap-2">
                🎨 Component Customization Lab
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Toggle custom components to see them in action
              </p>
            </div>
            <button
              onClick={() => setShowCustomizationPanel(!showCustomizationPanel)}
              className="px-3 py-1 text-sm rounded bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              {showCustomizationPanel ? 'Hide' : 'Show'}
            </button>
          </div>

          {showCustomizationPanel && (
            <>
              {/* MonthView Customizations */}
              {currentView === 'month' && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
                    📅 MonthView Components
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      {
                        key: 'useCustomWeekDayHeader' as const,
                        label: 'Week Day Header',
                        icon: '📅',
                      },
                      { key: 'useCustomDayCell' as const, label: 'Day Cell', icon: '📦' },
                      { key: 'useCustomDateHeader' as const, label: 'Date Header', icon: '🔢' },
                      {
                        key: 'useCustomAllDayEventBar' as const,
                        label: 'All Day Event',
                        icon: '📊',
                      },
                      { key: 'useCustomTimedEvent' as const, label: 'Timed Event', icon: '⏰' },
                      {
                        key: 'useCustomMoreIndicator' as const,
                        label: 'More Indicator',
                        icon: '➕',
                      },
                    ].map(({ key, label, icon }) => (
                      <label
                        key={key}
                        className={`
                              flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer
                              transition-all duration-200
                              ${customizations[key]
                            ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500 shadow-md'
                            : 'bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-blue-300'
                          }
                            `}
                      >
                        <input
                          type="checkbox"
                          checked={customizations[key]}
                          onChange={() => toggleCustomization(key)}
                          className="w-5 h-5 rounded cursor-pointer"
                        />
                        <span className="text-xl">{icon}</span>
                        <span className="font-medium text-sm">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* WeekView Customizations */}
              {currentView === 'week' && (
                <div className="mb-4">
                  <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
                    📊 WeekView Components
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      {
                        key: 'useCustomWeekViewDayHeader' as const,
                        label: 'Day Header',
                        icon: '📆',
                      },
                      {
                        key: 'useCustomWeekViewTimedEvent' as const,
                        label: 'Timed Event',
                        icon: '⏱️',
                      },
                      { key: 'useCustomTimeLabel' as const, label: 'Time Label', icon: '🕐' },
                      { key: 'useCustomAllDayEventBar' as const, label: 'All Day Event', icon: '📊' },
                    ].map(({ key, label, icon }) => (
                      <label
                        key={key}
                        className={`
                            flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer
                            transition-all duration-200
                            ${customizations[key]
                            ? 'bg-purple-100 dark:bg-purple-900 border-2 border-purple-500 shadow-md'
                            : 'bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-purple-300'
                          }
                          `}
                      >
                        <input
                          type="checkbox"
                          checked={customizations[key]}
                          onChange={() => toggleCustomization(key)}
                          className="w-5 h-5 rounded cursor-pointer"
                        />
                        <span className="text-xl">{icon}</span>
                        <span className="font-medium text-sm">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* DayView Customizations */}
              {currentView === 'day' && (
                <div className="mb-4">
                  <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
                    📅 DayView Components
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { key: 'useCustomDayAllDayEvent' as const, label: 'All Day Event', icon: '📊' },
                      { key: 'useCustomDayTimedEvent' as const, label: 'Timed Event', icon: '⏰' },
                      { key: 'useCustomDayTimeLabel' as const, label: 'Time Label', icon: '🕐' },
                    ].map(({ key, label, icon }) => (
                      <label
                        key={key}
                        className={`
                            flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer
                            transition-all duration-200
                            ${customizations[key]
                            ? 'bg-green-100 dark:bg-green-900 border-2 border-green-500 shadow-md'
                            : 'bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-green-300'
                          }
                          `}
                      >
                        <input
                          type="checkbox"
                          checked={customizations[key]}
                          onChange={() => toggleCustomization(key)}
                          className="w-5 h-5 rounded cursor-pointer"
                        />
                        <span className="text-xl">{icon}</span>
                        <span className="font-medium text-sm">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* ResourceDayView Customizations */}
              {currentView === 'resource' && (
                <div className="mb-4">
                  <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
                    🏢 ResourceDayView Components
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      { key: 'useCustomResourceHeader' as const, label: 'Resource Header', icon: '🏷️' },
                      { key: 'useCustomResourceAllDayEvent' as const, label: 'All Day Event', icon: '📊' },
                      { key: 'useCustomResourceTimedEvent' as const, label: 'Timed Event', icon: '⏰' },
                      { key: 'useCustomResourceTimeLabel' as const, label: 'Time Label', icon: '🕐' },
                    ].map(({ key, label, icon }) => (
                      <label
                        key={key}
                        className={`
                            flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer
                            transition-all duration-200
                            ${customizations[key]
                            ? 'bg-orange-100 dark:bg-orange-900 border-2 border-orange-500 shadow-md'
                            : 'bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-orange-300'
                          }
                          `}
                      >
                        <input
                          type="checkbox"
                          checked={customizations[key]}
                          onChange={() => toggleCustomization(key)}
                          className="w-5 h-5 rounded cursor-pointer"
                        />
                        <span className="text-xl">{icon}</span>
                        <span className="font-medium text-sm">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Show controls only if there are customizations for current view */}
              {(currentView === 'month' || currentView === 'week' || currentView === 'day' || currentView === 'resource') && (
                <div className="flex gap-2">
                  <button
                    onClick={enableAllCustomizations}
                    className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    Enable All
                  </button>
                  <button
                    onClick={resetCustomizations}
                    className="px-4 py-2 rounded bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors text-sm font-medium"
                  >
                    Reset All
                  </button>
                  <div className="flex-1" />
                  <div className="px-4 py-2 rounded bg-white dark:bg-gray-700 text-sm">
                    <span className="font-medium">Active:</span>{' '}
                    <span className="text-blue-600 dark:text-blue-400 font-bold">
                      {currentView === 'month'
                        ? `${[
                          customizations.useCustomWeekDayHeader,
                          customizations.useCustomDayCell,
                          customizations.useCustomDateHeader,
                          customizations.useCustomAllDayEventBar,
                          customizations.useCustomTimedEvent,
                          customizations.useCustomMoreIndicator,
                        ].filter(Boolean).length
                        } / 6`
                        : currentView === 'week'
                          ? `${[
                            customizations.useCustomWeekViewDayHeader,
                            customizations.useCustomWeekViewTimedEvent,
                            customizations.useCustomTimeLabel,
                            customizations.useCustomAllDayEventBar,
                          ].filter(Boolean).length
                          } / 4`
                          : currentView === 'day'
                            ? `${[
                              customizations.useCustomDayAllDayEvent,
                              customizations.useCustomDayTimedEvent,
                              customizations.useCustomDayTimeLabel,
                            ].filter(Boolean).length
                            } / 3`
                            : `${[
                              customizations.useCustomResourceHeader,
                              customizations.useCustomResourceAllDayEvent,
                              customizations.useCustomResourceTimedEvent,
                              customizations.useCustomResourceTimeLabel,
                            ].filter(Boolean).length
                            } / 4`}
                    </span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentView('month')}
              className={`px-4 py-2 rounded transition-colors ${currentView === 'month'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary hover:bg-secondary/80'
                }`}
            >
              Month
            </button>
            <button
              onClick={() => setCurrentView('week')}
              className={`px-4 py-2 rounded transition-colors ${currentView === 'week'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary hover:bg-secondary/80'
                }`}
            >
              Week
            </button>
            <button
              onClick={() => setCurrentView('day')}
              className={`px-4 py-2 rounded transition-colors ${currentView === 'day'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary hover:bg-secondary/80'
                }`}
            >
              Day
            </button>
            <button
              onClick={() => setCurrentView('resource')}
              className={`px-4 py-2 rounded transition-colors ${currentView === 'resource'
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
        <div className="bg-background border border-border rounded-lg overflow-auto">
          {currentView === 'month' && (
            <MonthView
              date={currentDate}
              events={sampleEvents}
              onEventClick={handleEventClick}
              onDateClick={handleDateClick}
              weekStartsOn={0}
              showWeekends={true}
              components={customComponents}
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
              components={weekViewCustomComponents}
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
              components={dayViewCustomComponents}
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
              components={resourceDayViewCustomComponents}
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
              Each view (Month, Week, Day, Resource) is a standalone component that can be imported
              independently.
            </p>
          </div>
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">⚡ TypeScript First</h3>
            <p className="text-muted-foreground">
              Full TypeScript support with comprehensive type definitions for all components and
              utilities.
            </p>
          </div>
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">🎨 Tailwind Styling</h3>
            <p className="text-muted-foreground">
              Built with Tailwind CSS v3 with dark mode support and customizable themes.
            </p>
          </div>
          <div className="p-6 bg-muted rounded-lg">
            <h3 className="text-xl font-bold mb-2">📅 date-fns Powered</h3>
            <p className="text-muted-foreground">
              All date operations use date-fns for reliable and consistent date handling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
