import React, { useMemo, useEffect, useState } from 'react';
import { startOfDay, differenceInCalendarDays, endOfDay, min, max } from 'date-fns';
import { useMeasure } from 'react-use';
import type { MonthViewProps, CalendarEvent, DateHeaderProps, AllDayEventBarProps, MoreIndicatorProps, DayCellProps, WeekDayHeaderProps } from '@/types';
import {
  getMonthViewDays,
  getMonthDateRange,
  isDateInMonth,
  isDateToday,
  getWeekDays,
} from '@/core/date/utils';
import { getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { cn } from '@/utils/cn';
import { EventItem } from '@/components/EventItem';

// Hook to detect mobile breakpoint
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    // Check if window is defined (SSR safety)
    if (typeof window === 'undefined') return;
    
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    setIsMobile(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);
    
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);
  
  return isMobile;
};

// Default components
const DefaultWeekDayHeader: React.FC<WeekDayHeaderProps> = ({ day, isLastCol }) => (
  <div 
    className={cn(
      'text-sm font-medium text-muted-foreground p-2 text-center border-r border-b border-border',
      isLastCol && 'border-r-0'
    )}
  >
    {day}
  </div>
);

const DefaultDateHeader: React.FC<DateHeaderProps> = ({ date, isToday, isCurrentMonth, onClick }) => (
  <div
    className={cn(
      'h-8 px-2 py-1 flex items-center justify-end cursor-pointer hover:bg-accent/30 transition-colors border-border',
      !isCurrentMonth && 'text-muted-foreground'
    )}
    onClick={onClick}
  >
    <div
      className={cn(
        'text-sm font-medium',
        isToday &&
          'w-6 h-6 flex items-center justify-center rounded-full bg-primary text-primary-foreground'
      )}
    >
      {date.getDate()}
    </div>
  </div>
);

const DefaultAllDayEventBar: React.FC<AllDayEventBarProps> = ({ event, width, endsInWeek, onClick }) => {
  const roundedClass = endsInWeek ? 'rounded' : 'rounded-l';
  
  return (
    <div
      className="h-5 flex cursor-pointer overflow-visible relative"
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
        className={cn(
          'h-full w-full px-2 text-xs font-medium truncate',
          'bg-primary/90 text-primary-foreground border-primary flex flex-row items-center',
          roundedClass
        )}
        style={{ backgroundColor: event.color }}
      >
        {event.title}
      </div>
    </div>
  );
};

const DefaultMoreIndicator: React.FC<MoreIndicatorProps> = ({ count, onClick }) => (
  <div 
    className="text-xs text-muted-foreground font-medium cursor-pointer hover:bg-accent/30 px-1"
    onClick={onClick}
  >
    +{count} more
  </div>
);

const DefaultDayCell: React.FC<DayCellProps> = ({ 
  isToday, 
  isCurrentMonth, 
  isLastCol, 
  children 
}) => (
  <div
    className={cn(
      'border-r border-b border-border flex flex-col overflow-visible h-full',
      isLastCol && 'border-r-0',
      !isCurrentMonth && 'bg-muted/30',
      isToday && 'bg-primary/5'
    )}
  >
    {children}
  </div>
);

type EventWithLayout = {
  event: CalendarEvent;
  row: number;
  startDayIndex: number;
  endDayIndex: number;
};

interface WeekRowProps {
  week: Date[];
  weekLayouts: EventWithLayout[];
  totalAllDayRows: number;
  gridCols: string;
  date: Date;
  timedEventsByDate: Map<string, CalendarEvent[]>;
  calculateEventSpanInWeek: (event: CalendarEvent, day: Date, week: Date[]) => number;
  onDateClick?: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
  MAX_VISIBLE_EVENTS: number;
  DateHeader: React.ComponentType<DateHeaderProps>;
  AllDayEventBar: React.ComponentType<AllDayEventBarProps>;
  TimedEvent: React.ComponentType<{ event: CalendarEvent; onClick?: (event: CalendarEvent) => void; showTime?: boolean }>;
  MoreIndicator: React.ComponentType<MoreIndicatorProps>;
  DayCell: React.ComponentType<DayCellProps>;
}

const WeekRow: React.FC<WeekRowProps> = ({
  week,
  weekLayouts,
  totalAllDayRows,
  gridCols,
  date,
  timedEventsByDate,
  calculateEventSpanInWeek,
  onDateClick,
  onEventClick,
  MAX_VISIBLE_EVENTS,
  DateHeader,
  AllDayEventBar,
  TimedEvent,
  MoreIndicator,
  DayCell,
}) => {
  const [cellRef, { width: cellWidth }] = useMeasure<HTMLDivElement>();
  const isMobile = useIsMobile();

  return (
    <div className={cn('grid h-full overflow-visible', gridCols)}>
      {week.map((day, dayIndex) => {
        const dateKey = startOfDay(day).toISOString();
        const isCurrentMonth = isDateInMonth(day, date);
        const isToday = isDateToday(day);
        const isLastCol = dayIndex === week.length - 1;

        // Get layouts for events that START on this day
        const dayLayoutsStarting = weekLayouts.filter(
          layout => layout.startDayIndex === dayIndex
        );

        // Get timed events
        const dayTimedEvents = timedEventsByDate.get(dateKey) || [];

        // Calculate visible events and hidden count
        const visibleAllDayRows = Math.min(totalAllDayRows, MAX_VISIBLE_EVENTS);
        const visibleLayouts = dayLayoutsStarting.filter(layout => layout.row < visibleAllDayRows);
        const hiddenAllDayCount = dayLayoutsStarting.length - visibleLayouts.length;
        
        const remainingSlots = MAX_VISIBLE_EVENTS - visibleAllDayRows;
        const visibleTimedEvents = remainingSlots > 0 ? dayTimedEvents.slice(0, remainingSlots) : [];
        const hiddenTimedCount = Math.max(0, dayTimedEvents.length - visibleTimedEvents.length);
        const totalHiddenCount = hiddenAllDayCount + hiddenTimedCount;

        return (
          <div key={dayIndex} ref={dayIndex === 0 ? cellRef : undefined} className="h-full">
            <DayCell
              date={day}
              isToday={isToday}
              isCurrentMonth={isCurrentMonth}
              isLastCol={isLastCol}
            >
              {/* Date header */}
              <DateHeader 
                date={day}
                isToday={isToday}
                isCurrentMonth={isCurrentMonth}
                onClick={() => onDateClick?.(day)}
              />

              {/* Events area */}
              <div className="p-1 md:p-2 flex-1 space-y-1 overflow-visible">
                {/* All-day events - render by row to prevent overlaps */}
                {Array.from({ length: visibleAllDayRows }, (_, rowIdx) => {
                  const layoutInRow = visibleLayouts.find(layout => layout.row === rowIdx);
                  
                  if (!layoutInRow) {
                    // Empty row placeholder
                    return <div key={`empty-${rowIdx}`} className="h-5" />;
                  }

                  const { event } = layoutInRow;
                  const span = calculateEventSpanInWeek(event, day, week);
                  // p-1 (mobile) = 4px, md:p-2 (desktop) = 8px
                  // Dynamically adjust padding based on screen size
                  const endsInWeek = layoutInRow.endDayIndex < week.length - 1;
                  const basePadding = isMobile ? 4 : 8; // p-1 or p-2
                  // If event continues to next week (줄바꿈 있음): subtract right padding only
                  // If event ends in this week (줄바꿈 없음): subtract both left and right padding
                  const paddingAdjustment = endsInWeek ? basePadding * 2 : basePadding;
                  const widthPx = cellWidth > 0 ? (span * cellWidth - paddingAdjustment) : 0;
                  const width = widthPx > 0 ? `${widthPx}px` : `${span * 100}%`;

                  return (
                    <AllDayEventBar
                      key={event.id}
                      event={event}
                      span={span}
                      endsInWeek={endsInWeek}
                      width={width}
                      onClick={onEventClick}
                    />
                  );
                })}

                {/* Timed events */}
                {visibleTimedEvents.map((event) => (
                  <TimedEvent
                    key={event.id}
                    event={event}
                    onClick={onEventClick}
                    showTime={true}
                  />
                ))}

                {/* "+X more" indicator */}
                {totalHiddenCount > 0 && (
                  <MoreIndicator
                    count={totalHiddenCount}
                    onClick={() => onDateClick?.(day)}
                  />
                )}
              </div>
            </DayCell>
          </div>
        );
      })}
    </div>
  );
};

export const MonthView: React.FC<MonthViewProps> = ({
  date,
  events = [],
  onEventClick,
  onDateClick,
  onDateRangeChange,
  className,
  height,
  weekStartsOn = 0,
  locale,
  showWeekends = true,
  components,
}) => {
  // Use custom components or defaults
  const WeekDayHeader = components?.WeekDayHeader ?? DefaultWeekDayHeader;
  const DateHeader = components?.DateHeader ?? DefaultDateHeader;
  const AllDayEventBar = components?.AllDayEventBar ?? DefaultAllDayEventBar;
  const TimedEvent = components?.TimedEvent ?? EventItem;
  const MoreIndicator = components?.MoreIndicator ?? DefaultMoreIndicator;
  const DayCell = components?.DayCell ?? DefaultDayCell;
  const dateRange = useMemo(() => {
    return getMonthDateRange(date, weekStartsOn);
  }, [date, weekStartsOn]);

  const { filteredEvents } = useCalendarEvents(events, dateRange);

  const days = useMemo(() => {
    const allDays = getMonthViewDays(date, weekStartsOn);
    if (!showWeekends) {
      return allDays.filter((day) => {
        const dayOfWeek = day.getDay();
        return dayOfWeek !== 0 && dayOfWeek !== 6;
      });
    }
    return allDays;
  }, [date, weekStartsOn, showWeekends]);

  const weekDays = useMemo(() => {
    const allWeekDays = getWeekDays(weekStartsOn, locale);
    if (!showWeekends) {
      return allWeekDays.filter((_, index) => {
        const dayIndex = (weekStartsOn + index) % 7;
        return dayIndex !== 0 && dayIndex !== 6;
      });
    }
    return allWeekDays;
  }, [weekStartsOn, locale, showWeekends]);

  const weeks = useMemo(() => {
    const result: Date[][] = [];
    const daysPerWeek = showWeekends ? 7 : 5;
    for (let i = 0; i < days.length; i += daysPerWeek) {
      result.push(days.slice(i, i + daysPerWeek));
    }
    return result;
  }, [days, showWeekends]);

  // Separate all-day and timed events
  const allDayEvents = useMemo(() => {
    return getAllDayEvents(filteredEvents);
  }, [filteredEvents]);

  const timedEvents = useMemo(() => {
    return getTimedEvents(filteredEvents);
  }, [filteredEvents]);

  // Group timed events by date
  const timedEventsByDate = useMemo(() => {
    const map = new Map<string, typeof timedEvents>();
    timedEvents.forEach(event => {
      const key = startOfDay(event.start).toISOString();
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)!.push(event);
    });
    return map;
  }, [timedEvents]);

  // Helper: Check if event is active on this day (starts, ends, or spans this day)
  const eventIsActiveOnDay = (event: CalendarEvent, day: Date): boolean => {
    const dayStart = startOfDay(day);
    const dayEnd = endOfDay(day);
    const eventStart = startOfDay(event.start);
    const eventEnd = endOfDay(event.end);
    return eventStart <= dayEnd && eventEnd >= dayStart;
  };

  // Helper: Calculate how many days this event spans within the current week
  const calculateEventSpanInWeek = (event: CalendarEvent, day: Date, week: Date[]): number => {
    const eventStart = startOfDay(event.start);
    const eventEnd = endOfDay(event.end);
    const weekStart = startOfDay(week[0]);
    const weekEnd = endOfDay(week[week.length - 1]);

    // Clamp event to the week boundaries
    const clampedStart = max([eventStart, weekStart]);
    const clampedEnd = min([eventEnd, weekEnd]);

    // Calculate span from current day to clamped end
    const spanStart = max([clampedStart, startOfDay(day)]);
    const span = differenceInCalendarDays(clampedEnd, spanStart) + 1;

    return Math.max(1, span);
  };

  // Layout calculation: Assign rows to all-day events to prevent overlaps
  const eventLayoutsByWeek = useMemo(() => {
    const layoutMap = new Map<number, EventWithLayout[]>();

    weeks.forEach((week, weekIndex) => {
      // Get all all-day events active in this week
      const weekEvents = allDayEvents.filter(event =>
        week.some(day => eventIsActiveOnDay(event, day))
      );

      // Calculate start/end day indices for each event within this week
      const eventsWithIndices = weekEvents.map(event => {
        const eventStart = startOfDay(event.start);
        const eventEnd = endOfDay(event.end);
        const weekStart = startOfDay(week[0]);
        const weekEnd = endOfDay(week[week.length - 1]);

        const clampedStart = max([eventStart, weekStart]);
        const clampedEnd = min([eventEnd, weekEnd]);

        const startDayIndex = differenceInCalendarDays(clampedStart, weekStart);
        const endDayIndex = differenceInCalendarDays(clampedEnd, weekStart);

        return {
          event,
          startDayIndex,
          endDayIndex,
        };
      });

      // Sort by start day, then by duration (longer events first)
      eventsWithIndices.sort((a, b) => {
        if (a.startDayIndex !== b.startDayIndex) {
          return a.startDayIndex - b.startDayIndex;
        }
        return (b.endDayIndex - b.startDayIndex) - (a.endDayIndex - a.startDayIndex);
      });

      // Assign rows using greedy algorithm
      const layouts: EventWithLayout[] = [];
      const rowOccupancy: boolean[][] = []; // rowOccupancy[row][dayIndex] = is occupied

      eventsWithIndices.forEach(({ event, startDayIndex, endDayIndex }) => {
        // Find the first row where all days are free
        let assignedRow = -1;
        for (let row = 0; row < 100; row++) {
          if (!rowOccupancy[row]) {
            rowOccupancy[row] = new Array(week.length).fill(false);
          }

          let canFit = true;
          for (let dayIdx = startDayIndex; dayIdx <= endDayIndex; dayIdx++) {
            if (rowOccupancy[row][dayIdx]) {
              canFit = false;
              break;
            }
          }

          if (canFit) {
            assignedRow = row;
            // Mark this row as occupied for these days
            for (let dayIdx = startDayIndex; dayIdx <= endDayIndex; dayIdx++) {
              rowOccupancy[row][dayIdx] = true;
            }
            break;
          }
        }

        layouts.push({
          event,
          row: assignedRow,
          startDayIndex,
          endDayIndex,
        });
      });

      layoutMap.set(weekIndex, layouts);
    });

    return layoutMap;
  }, [weeks, allDayEvents]);

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange, onDateRangeChange]);

  const gridCols = showWeekends ? 'grid-cols-7' : 'grid-cols-5';
  const MAX_VISIBLE_EVENTS = 5; // Maximum all-day + timed events to show before "+X more"

  return (
    <div
      className={cn('tw-calendar tw-calendar-month', className)}
      style={{ height }}
    >
      {/* Week day headers */}
      <div className={cn('grid', gridCols)}>
        {weekDays.map((day, index) => (
          <WeekDayHeader
            key={index}
            day={day}
            dayIndex={index}
            isLastCol={index === weekDays.length - 1}
          />
        ))}
      </div>

      {/* Calendar grid */}
      <div className="flex-1 overflow-auto grid" style={{ gridAutoRows: '1fr' }}>
        {weeks.map((week, weekIndex) => {
          const weekLayouts = eventLayoutsByWeek.get(weekIndex) || [];
          const maxRow = weekLayouts.reduce((max, layout) => Math.max(max, layout.row), -1);
          const totalAllDayRows = maxRow + 1;

          return <WeekRow 
            key={weekIndex}
            week={week}
            weekLayouts={weekLayouts}
            totalAllDayRows={totalAllDayRows}
            gridCols={gridCols}
            date={date}
            timedEventsByDate={timedEventsByDate}
            calculateEventSpanInWeek={calculateEventSpanInWeek}
            onDateClick={onDateClick}
            onEventClick={onEventClick}
            MAX_VISIBLE_EVENTS={MAX_VISIBLE_EVENTS}
            DateHeader={DateHeader}
            AllDayEventBar={AllDayEventBar}
            TimedEvent={TimedEvent}
            MoreIndicator={MoreIndicator}
            DayCell={DayCell}
          />;
        })}
      </div>
    </div>
  );
};
