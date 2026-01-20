import React, { useMemo, useEffect } from 'react';
import { format, startOfDay } from 'date-fns';
import type { MonthViewProps } from '@/types';
import {
  getMonthViewDays,
  getMonthDateRange,
  isDateInMonth,
  isDateToday,
  getWeekDays,
} from '@/core/date/utils';
import { getTimedEvents } from '@/core/events/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { cn } from '@/utils/cn';
import {
  getEventSegments,
  getMaxRowsPerWeek,
} from '@/core/events/multiDayLayout';
import { MultiDayEventBar } from '@/components/MultiDayEventBar';
import { EventItem } from '@/components/EventItem';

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
}) => {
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

  // Separate all-day and timed events
  const allDayEvents = useMemo(() => {
    return filteredEvents.filter(e => e.allDay);
  }, [filteredEvents]);

  const timedEvents = useMemo(() => {
    return getTimedEvents(filteredEvents);
  }, [filteredEvents]);

  // Calculate event segments for multi-day display
  const eventSegments = useMemo(() => {
    if (days.length === 0) return [];
    return getEventSegments(
      allDayEvents,
      days[0],
      days[days.length - 1],
      weekStartsOn
    );
  }, [allDayEvents, days, weekStartsOn]);

  const maxRowsPerWeek = useMemo(() => {
    return getMaxRowsPerWeek(eventSegments);
  }, [eventSegments]);

  const weeks = useMemo(() => {
    const result: Date[][] = [];
    const daysPerWeek = showWeekends ? 7 : 5;
    for (let i = 0; i < days.length; i += daysPerWeek) {
      result.push(days.slice(i, i + daysPerWeek));
    }
    return result;
  }, [days, showWeekends]);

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

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange, onDateRangeChange]);

  const gridCols = showWeekends ? 'grid-cols-7' : 'grid-cols-5';

  return (
    <div
      className={cn('tw-calendar tw-calendar-month', className)}
      style={{ height }}
    >
      {/* Header */}
      <div className="border-b border-border mb-2 pb-2">
        <h2 className="text-2xl font-bold">
          {format(date, 'MMMM yyyy', { locale })}
        </h2>
      </div>

      {/* Week day headers */}
      <div className={cn('grid', gridCols)}>
        {weekDays.map((day, index) => (
          <div 
            key={index} 
            className={cn(
              'tw-calendar-day-header text-center border-r border-b border-border',
              index === weekDays.length - 1 && 'border-r-0'
            )}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="flex-1 overflow-auto">
        {weeks.map((week, weekIndex) => {
          const weekSegments = eventSegments.filter(
            seg => seg.weekIndex === weekIndex
          );
          const maxRows = maxRowsPerWeek.get(weekIndex) || 0;
          const eventRowHeight = 22; // Fixed height for each event row

          return (
            <div key={weekIndex} className="relative">
              {/* Week Grid */}
              <div className={cn('grid', gridCols)}>
                {week.map((day, dayIndex) => {
                  const dateKey = startOfDay(day).toISOString();
                  const dayTimedEvents = timedEventsByDate.get(dateKey) || [];
                  const isCurrentMonth = isDateInMonth(day, date);
                  const isToday = isDateToday(day);
                  const isLastCol = dayIndex === week.length - 1;

                  return (
                    <div
                      key={dayIndex}
                      className={cn(
                        'border-r border-b border-border flex flex-col',
                        isLastCol && 'border-r-0',
                        !isCurrentMonth && 'bg-muted/30',
                        isToday && 'bg-primary/5'
                      )}
                    >
                      {/* Date row */}
                      <div
                        className={cn(
                          'h-8 px-2 py-1 flex items-center justify-start cursor-pointer hover:bg-accent/30 transition-colors border-b border-border relative z-10',
                          !isCurrentMonth && 'text-muted-foreground'
                        )}
                        onClick={() => onDateClick?.(day)}
                      >
                        <div
                          className={cn(
                            'text-sm font-medium',
                            isToday &&
                              'w-6 h-6 flex items-center justify-center rounded-full bg-primary text-primary-foreground'
                          )}
                        >
                          {day.getDate()}
                        </div>
                      </div>

                      {/* Multi-day events area - space holder */}
                      <div
                        style={{ 
                          minHeight: maxRows > 0 ? `${maxRows * eventRowHeight}px` : '0px',
                        }}
                      />

                      {/* Timed events area */}
                      <div
                        className={cn(
                          'p-2 min-h-[60px] flex-1 cursor-pointer hover:bg-accent/30 transition-colors relative z-10'
                        )}
                        onClick={() => onDateClick?.(day)}
                      >
                        <div className="space-y-1">
                          {dayTimedEvents.slice(0, 3).map((event) => (
                            <EventItem
                              key={event.id}
                              event={event}
                              onClick={onEventClick}
                              showTime={true}
                            />
                          ))}
                          {dayTimedEvents.length > 3 && (
                            <div className="text-xs text-muted-foreground font-medium">
                              +{dayTimedEvents.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Multi-day event overlay - positioned absolutely */}
              {maxRows > 0 && (
                <div
                  className={cn(
                    'absolute left-0 right-0 grid pointer-events-none',
                    gridCols
                  )}
                  style={{ 
                    top: '33px', // After date row (32px + 1px border)
                    height: `${maxRows * eventRowHeight}px`,
                    gridTemplateRows: `repeat(${maxRows}, ${eventRowHeight}px)`,
                  }}
                >
                  {weekSegments.map((segment, idx) => (
                    <div
                      key={`${segment.event.id}-${segment.weekIndex}-${idx}`}
                      className="pointer-events-auto"
                      style={{
                        gridColumn: `${segment.startCol + 1} / ${segment.endCol + 2}`,
                        gridRow: segment.row + 1,
                        height: `${eventRowHeight}px`,
                      }}
                    >
                      <MultiDayEventBar segment={segment} onClick={onEventClick} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
