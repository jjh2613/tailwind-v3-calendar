import React, { useMemo, useEffect, useState } from 'react';
import { format, startOfDay, differenceInCalendarDays, endOfDay, min, max } from 'date-fns';
import { useMeasure } from 'react-use';
import type {
  WeekViewProps,
  CalendarEvent,
  WeekDayHeaderPropsForWeek,
  TimedEventProps,
  TimeLabelProps,
} from '@/types';
import {
  getWeekViewDays,
  getWeekDateRange,
  generateTimeSlots,
  isDateToday,
} from '@/core/date/utils';
import { getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { EventItem } from '@/components/EventItem';
import { cn } from '@/utils/cn';

// Hook to detect mobile breakpoint
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(max-width: 768px)');
    setIsMobile(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handler);

    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return isMobile;
};

type EventWithLayout = {
  event: CalendarEvent;
  row: number;
  startDayIndex: number;
  endDayIndex: number;
};

// Default components
const DefaultWeekDayHeader: React.FC<WeekDayHeaderPropsForWeek> = ({ day, isToday, isLastCol }) => (
  <div
    className={cn(
      'flex-1 text-sm font-medium text-muted-foreground p-2 text-center border-r border-border',
      isLastCol && 'border-r-0',
      isToday && 'bg-primary/10'
    )}
  >
    <div className="text-xs text-muted-foreground">{format(day, 'EEE')}</div>
    <div
      className={cn(
        'text-lg font-semibold',
        isToday &&
        'w-8 h-8 mx-auto flex items-center justify-center rounded-full bg-primary text-primary-foreground'
      )}
    >
      {format(day, 'd')}
    </div>
  </div>
);

const DefaultTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, height, className }) => (
  <EventItem
    event={event}
    onClick={onClick}
    showTime={true}
    height={height}
    className={cn('h-full overflow-hidden', className)}
  />
);

const DefaultTimeLabel: React.FC<TimeLabelProps> = ({ time }) => (
  <div className="border-t border-border min-h-[40px] text-xs text-muted-foreground p-2 text-right">
    {time}
  </div>
);

export const WeekView: React.FC<WeekViewProps> = ({
  date,
  events = [],
  onEventClick,
  onDateClick,
  onDateRangeChange,
  className,
  height,
  weekStartsOn = 0,
  showWeekends = true,
  showAllDaySlot = true,
  startHour = 0,
  endHour = 24,
  slotDuration = 30,
  components,
}) => {
  const dateRange = useMemo(() => {
    return getWeekDateRange(date, weekStartsOn);
  }, [date, weekStartsOn]);

  const { filteredEvents } = useCalendarEvents(events, dateRange);

  const days = useMemo(() => {
    const allDays = getWeekViewDays(date, weekStartsOn);
    if (!showWeekends) {
      return allDays.filter((day) => {
        const dayOfWeek = day.getDay();
        return dayOfWeek !== 0 && dayOfWeek !== 6;
      });
    }
    return allDays;
  }, [date, weekStartsOn, showWeekends]);

  const timeSlots = useMemo(() => {
    return generateTimeSlots(date, startHour, endHour, slotDuration);
  }, [date, startHour, endHour, slotDuration]);

  // Separate all-day and timed events
  const allDayEvents = useMemo(() => {
    return getAllDayEvents(filteredEvents);
  }, [filteredEvents]);

  const timedEvents = useMemo(() => {
    return getTimedEvents(filteredEvents);
  }, [filteredEvents]);

  // Helper: Check if event is active on this day
  const eventIsActiveOnDay = (event: CalendarEvent, day: Date): boolean => {
    const dayStart = startOfDay(day);
    const dayEnd = endOfDay(day);
    const eventStart = startOfDay(event.start);
    const eventEnd = endOfDay(event.end);
    return eventStart <= dayEnd && eventEnd >= dayStart;
  };

  // Layout calculation: Assign rows to all-day events to prevent overlaps
  const allDayEventLayouts = useMemo(() => {
    const weekEvents = allDayEvents.filter((event) =>
      days.some((day) => eventIsActiveOnDay(event, day))
    );

    const eventsWithIndices = weekEvents.map((event) => {
      const eventStart = startOfDay(event.start);
      const eventEnd = endOfDay(event.end);
      const weekStart = startOfDay(days[0]);
      const weekEnd = endOfDay(days[days.length - 1]);

      const clampedStart = max([eventStart, weekStart]);
      const clampedEnd = min([eventEnd, weekEnd]);

      const startDayIndex = differenceInCalendarDays(clampedStart, weekStart);
      const endDayIndex = differenceInCalendarDays(clampedEnd, weekStart);

      return { event, startDayIndex, endDayIndex };
    });

    eventsWithIndices.sort((a, b) => {
      if (a.startDayIndex !== b.startDayIndex) {
        return a.startDayIndex - b.startDayIndex;
      }
      return b.endDayIndex - b.startDayIndex - (a.endDayIndex - a.startDayIndex);
    });

    const layouts: EventWithLayout[] = [];
    const rowOccupancy: boolean[][] = [];

    eventsWithIndices.forEach(({ event, startDayIndex, endDayIndex }) => {
      let assignedRow = -1;
      for (let row = 0; row < 100; row++) {
        if (!rowOccupancy[row]) {
          rowOccupancy[row] = new Array(days.length).fill(false);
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
          for (let dayIdx = startDayIndex; dayIdx <= endDayIndex; dayIdx++) {
            rowOccupancy[row][dayIdx] = true;
          }
          break;
        }
      }

      layouts.push({ event, row: assignedRow, startDayIndex, endDayIndex });
    });

    return layouts;
  }, [allDayEvents, days]);

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange.start, dateRange.end]);

  const isMobile = useIsMobile();
  const [cellRef, { width: cellWidth }] = useMeasure<HTMLDivElement>();

  const maxRows = useMemo(() => {
    return Math.max(0, ...allDayEventLayouts.map((l) => l.row)) + 1;
  }, [allDayEventLayouts]);

  // Week start/end for continuity checks
  const weekStart = useMemo(() => startOfDay(days[0]), [days]);
  const weekEnd = useMemo(() => endOfDay(days[days.length - 1]), [days]);

  // Get component implementations (custom or default)
  const WeekDayHeader = components?.WeekDayHeader || DefaultWeekDayHeader;
  const TimedEvent = components?.TimedEvent || DefaultTimedEvent;
  const TimeLabel = components?.TimeLabel || DefaultTimeLabel;

  return (
    <div className={cn('tw-calendar tw-calendar-week', className)} style={{ height }}>
      {/* Header */}

      {/* Week Grid with Time Column */}
      <div className="overflow-auto flex-1 flex flex-col">
        <div className="flex border-b border-border">
          {/* Time column header spacer */}
          <div className="w-16 flex-shrink-0 border-r border-border"></div>

          {/* Day headers */}
          {days.map((day, index) => (
            <WeekDayHeader
              key={index}
              day={day}
              isToday={isDateToday(day)}
              dayIndex={index}
              isLastCol={index === days.length - 1}
            />
          ))}
        </div>

        {/* All-day events row */}
        {showAllDaySlot && (
          <div className="flex border-b border-border">
            {/* Time column label */}
            <div className="w-16 flex-shrink-0 border-r border-border p-2 text-xs text-muted-foreground text-center">
              All Day
            </div>

            {/* All-day events for each day */}
            {days.map((_, dayIndex) => {
              return (
                <div
                  key={dayIndex}
                  ref={dayIndex === 0 ? cellRef : undefined}
                  className={cn(
                    'flex-1 p-1 md:p-2 relative border-r border-border',
                    dayIndex === days.length - 1 && 'border-r-0'
                  )}
                  style={{ height: `${Math.max(80, (maxRows + 1) * 28)}px` }}
                >
                  {/* Render events row by row for safer spacing */}
                  <div className="space-y-1">
                    {Array.from({ length: maxRows }, (_, rowIdx) => {
                      const eventsInRow = allDayEventLayouts.filter(
                        (layout) => layout.startDayIndex === dayIndex && layout.row === rowIdx
                      );

                      if (eventsInRow.length === 0) {
                        return <div key={`empty-${rowIdx}`} className="h-5" />;
                      }

                      return (
                        <div key={`row-${rowIdx}`} className="relative h-5">
                          {eventsInRow.map(({ event, startDayIndex, endDayIndex }) => {
                            const span = endDayIndex - startDayIndex + 1;
                            const basePadding = isMobile ? 4 : 8; // p-1 or p-2

                            // useMeasure returns content-box width, but we need border-box (including padding)
                            // Add padding to get full cell width: p-1 = 4px*2 = 8px, md:p-2 = 8px*2 = 16px
                            const cellPadding = basePadding * 2;
                            const fullCellWidth = cellWidth + cellPadding;

                            // Check if event starts before this week (continues from previous week)
                            const eventStart = startOfDay(event.start);
                            const eventEnd = endOfDay(event.end);
                            const startsBeforeWeek = eventStart < weekStart;
                            const endsAfterWeek = eventEnd > weekEnd;

                            // Calculate margins and width based on continuity
                            // Parent container has p-1 (4px) or md:p-2 (8px) padding
                            // absolute positioning is relative to padding inner edge

                            // If starts before week: negative margin to escape padding and stick to left edge
                            // If starts in week: no margin (stay inside padding)
                            const leftMargin = startsBeforeWeek ? -basePadding : 0;

                            // Width adjustment:
                            // - Subtract left padding if event starts in week (not before)
                            // - Subtract right padding if event ends in week (not after)
                            const widthAdjust =
                              (startsBeforeWeek ? 0 : basePadding) +
                              (endsAfterWeek ? 0 : basePadding);

                            const widthPx =
                              cellWidth > 0
                                ? fullCellWidth * span - widthAdjust
                                : 'auto';

                            // Debug logging
                            console.log('🔍 WeekView Multi-day Event Debug:', {
                              title: event.title,
                              eventStart: eventStart.toISOString(),
                              eventEnd: eventEnd.toISOString(),
                              weekStart: weekStart.toISOString(),
                              weekEnd: weekEnd.toISOString(),
                              span,
                              startDayIndex,
                              endDayIndex,
                              daysLength: days.length,
                              startsBeforeWeek,
                              endsAfterWeek,
                              cellWidth: `${cellWidth}px (content-box)`,
                              cellPadding: `${cellPadding}px`,
                              fullCellWidth: `${fullCellWidth}px (border-box)`,
                              isMobile,
                              basePadding,
                              leftMargin: `${leftMargin}px`,
                              widthAdjust: `${widthAdjust}px`,
                              widthPx: typeof widthPx === 'number' ? `${widthPx}px` : widthPx,
                              calculation: `(${fullCellWidth} * ${span}) - ${widthAdjust} = ${widthPx}`,
                            });

                            // Determine rounded corners based on continuity
                            const roundedClass = cn(
                              startsBeforeWeek && endsAfterWeek && 'rounded-none', // Both sides continue
                              startsBeforeWeek && !endsAfterWeek && 'rounded-r', // Continues from left, ends here
                              !startsBeforeWeek && endsAfterWeek && 'rounded-l', // Starts here, continues right
                              !startsBeforeWeek && !endsAfterWeek && 'rounded' // Starts and ends in week
                            );

                            return (
                              <div
                                key={event.id}
                                className="absolute z-10 left-0"
                                style={{
                                  marginLeft: `${leftMargin}px`,
                                  width: typeof widthPx === 'number' ? `${widthPx}px` : widthPx,
                                }}
                              >
                                <EventItem
                                  event={event}
                                  onClick={onEventClick}
                                  showTime={false}
                                  className={cn('w-full', roundedClass)}
                                />
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Time slots */}
        <div className="flex-1 overflow-auto">
          <div className="flex relative">
            {/* Time labels column */}
            <div className="w-16 flex-shrink-0 border-r border-border">
              {timeSlots.map((slot, index) => (
                <TimeLabel
                  key={index}
                  time={slot.minute === 0 ? format(slot.start, 'HH:mm') : ''}
                  hour={slot.hour}
                />
              ))}
            </div>

            {/* Day columns with time slots */}
            {days.map((day, dayIndex) => {
              const dayTimedEvents = timedEvents.filter((event) => eventIsActiveOnDay(event, day));

              return (
                <div
                  key={dayIndex}
                  className={cn(
                    'flex-1 relative border-r border-border',
                    dayIndex === days.length - 1 && 'border-r-0'
                  )}
                >
                  {/* Time slot grid */}
                  {timeSlots.map((slot, slotIndex) => (
                    <div
                      key={slotIndex}
                      className="border-t border-border min-h-[40px] cursor-pointer hover:bg-accent/30 transition-colors"
                      onClick={() => onDateClick?.(slot.start)}
                    />
                  ))}

                  {/* Events overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    {dayTimedEvents.map((event) => {
                      // Calculate position based on time
                      const startMinutes = event.start.getHours() * 60 + event.start.getMinutes();
                      const endMinutes = event.end.getHours() * 60 + event.end.getMinutes();
                      const duration = endMinutes - startMinutes;

                      const firstSlot = timeSlots[0];
                      const slotStartMinutes = firstSlot.hour * 60 + firstSlot.minute;

                      const top = ((startMinutes - slotStartMinutes) / slotDuration) * 40;
                      const eventHeight = (duration / slotDuration) * 40;

                      return (
                        <div
                          key={event.id}
                          className="absolute left-0 right-0 px-1 md:px-2 pointer-events-auto"
                          style={{
                            top: `${top}px`,
                            height: `${Math.max(20, eventHeight)}px`,
                          }}
                        >
                          <TimedEvent
                            event={event}
                            onClick={onEventClick}
                            height={Math.max(20, eventHeight)}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
