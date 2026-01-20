import React, { useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import type { DayViewProps } from '@/types';
import {
  getDayDateRange,
  generateTimeSlots,
  isDateToday,
} from '@/core/date/utils';
import { getEventsForDay, getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { TimeGrid } from '@/components/TimeGrid';
import { EventItem } from '@/components/EventItem';
import { cn } from '@/utils/cn';

export const DayView: React.FC<DayViewProps> = ({
  date,
  events = [],
  onEventClick,
  onDateClick,
  onDateRangeChange,
  className,
  height,
  locale,
  showAllDaySlot = true,
  startHour = 0,
  endHour = 24,
  slotDuration = 30,
}) => {
  const dateRange = useMemo(() => {
    return getDayDateRange(date);
  }, [date]);

  const { filteredEvents } = useCalendarEvents(events, dateRange);

  const timeSlots = useMemo(() => {
    return generateTimeSlots(date, startHour, endHour, slotDuration);
  }, [date, startHour, endHour, slotDuration]);

  const dayEvents = useMemo(() => {
    return getEventsForDay(filteredEvents, date);
  }, [filteredEvents, date]);

  const allDayEvents = useMemo(() => {
    return getAllDayEvents(dayEvents);
  }, [dayEvents]);

  const timedEvents = useMemo(() => {
    return getTimedEvents(dayEvents);
  }, [dayEvents]);

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange, onDateRangeChange]);

  return (
    <div
      className={cn('tw-calendar tw-calendar-day', className)}
      style={{ height }}
    >
      {/* Header */}
      <div className="border-b border-border mb-2 pb-2">
        <h2 className="text-2xl font-bold">
          {format(date, 'EEEE, MMMM d, yyyy', { locale })}
        </h2>
        {isDateToday(date) && (
          <p className="text-sm text-muted-foreground">Today</p>
        )}
      </div>

      {/* All-day events slot */}
      {showAllDaySlot && allDayEvents.length > 0 && (
        <div className="border-b border-border mb-4">
          <div className="p-3">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              All Day
            </h3>
            <div className="space-y-1">
              {allDayEvents.map((event) => (
                <EventItem
                  key={event.id}
                  event={event}
                  onClick={onEventClick}
                  showTime={false}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Time grid */}
      <div className="overflow-auto">
        <TimeGrid
          timeSlots={timeSlots}
          events={timedEvents}
          onSlotClick={(time) => onDateClick?.(time)}
          onEventClick={onEventClick}
        />
      </div>
    </div>
  );
};
