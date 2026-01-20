import React, { useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import type { WeekViewProps } from '@/types';
import {
  getWeekViewDays,
  getWeekDateRange,
  generateTimeSlots,
  isDateToday,
} from '@/core/date/utils';
import { getEventsForDay, getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { TimeGrid } from '@/components/TimeGrid';
import { EventItem } from '@/components/EventItem';
import { cn } from '@/utils/cn';

export const WeekView: React.FC<WeekViewProps> = ({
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
  showAllDaySlot = true,
  startHour = 0,
  endHour = 24,
  slotDuration = 30,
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

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange, onDateRangeChange]);

  const gridCols = showWeekends ? 'grid-cols-7' : 'grid-cols-5';

  return (
    <div
      className={cn('tw-calendar tw-calendar-week', className)}
      style={{ height }}
    >
      {/* Header */}
      <div className="border-b border-border mb-2 pb-2">
        <h2 className="text-2xl font-bold">
          {format(dateRange.start, 'MMM d', { locale })} -{' '}
          {format(dateRange.end, 'MMM d, yyyy', { locale })}
        </h2>
      </div>

      {/* Day headers */}
      <div className={cn('grid', gridCols, 'border-b border-border')}>
        {days.map((day, index) => (
          <div
            key={index}
            className={cn(
              'text-sm font-medium text-muted-foreground p-2 text-center',
              isDateToday(day) && 'bg-primary/10'
            )}
          >
            <div className="text-xs text-muted-foreground">
              {format(day, 'EEE', { locale })}
            </div>
            <div
              className={cn(
                'text-lg font-semibold',
                isDateToday(day) &&
                  'w-8 h-8 mx-auto flex items-center justify-center rounded-full bg-primary text-primary-foreground'
              )}
            >
              {format(day, 'd')}
            </div>
          </div>
        ))}
      </div>

      {/* All-day events slot */}
      {showAllDaySlot && (
        <div className={cn('grid', gridCols, 'border-b border-border')}>
          {days.map((day, index) => {
            const dayEvents = getEventsForDay(filteredEvents, day);
            const allDayEvents = getAllDayEvents(dayEvents);
            return (
              <div
                key={index}
                className="tw-calendar-cell p-2 min-h-[60px] space-y-1"
              >
                {allDayEvents.map((event) => (
                  <EventItem
                    key={event.id}
                    event={event}
                    onClick={onEventClick}
                    showTime={false}
                  />
                ))}
              </div>
            );
          })}
        </div>
      )}

      {/* Time grid */}
      <div className="overflow-auto">
        <div className={cn('grid', gridCols)}>
          {days.map((day, index) => {
            const dayEvents = getEventsForDay(filteredEvents, day);
            const timedEvents = getTimedEvents(dayEvents);
            return (
              <div key={index} className="border-r border-border last:border-r-0">
                <TimeGrid
                  timeSlots={timeSlots}
                  events={timedEvents}
                  onSlotClick={(time) => onDateClick?.(time)}
                  onEventClick={onEventClick}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
