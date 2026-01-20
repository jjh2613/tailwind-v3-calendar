import React, { useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import type { ResourceDayViewProps } from '@/types';
import {
  getDayDateRange,
  generateTimeSlots,
  isDateToday,
} from '@/core/date/utils';
import { getEventsForDay, getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { groupEventsByResource } from '@/core/resources/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { TimeGrid } from '@/components/TimeGrid';
import { EventItem } from '@/components/EventItem';
import { cn } from '@/utils/cn';

export const ResourceDayView: React.FC<ResourceDayViewProps> = ({
  date,
  events = [],
  resources,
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

  const eventsByResource = useMemo(() => {
    return groupEventsByResource(dayEvents, resources);
  }, [dayEvents, resources]);

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange, onDateRangeChange]);

  return (
    <div
      className={cn('tw-calendar tw-calendar-resource-day', className)}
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

      {/* Resource columns */}
      <div className="overflow-auto">
        <div className="flex">
          {/* Time labels column */}
          <div className="flex-shrink-0 w-16 border-r border-border">
            <div className="border-b border-r border-border p-3 font-medium h-12"></div>
            {showAllDaySlot && (
              <div className="border-b border-border h-20"></div>
            )}
            {timeSlots.map((slot, index) => (
              <div
                key={index}
                className="border-t border-border min-h-[40px] text-xs text-muted-foreground p-2 text-right"
              >
                {slot.minute === 0 && format(slot.start, 'HH:mm')}
              </div>
            ))}
          </div>

          {/* Resource columns */}
          {resources.map((resource) => {
            const resourceEvents = eventsByResource.get(resource.id) || [];
            const allDayEvents = getAllDayEvents(resourceEvents);
            const timedEvents = getTimedEvents(resourceEvents);

            return (
              <div
                key={resource.id}
                className="flex-1 min-w-[200px] border-r border-border"
              >
                {/* Resource header */}
                <div className="border-b border-r border-border p-3 font-medium h-12 flex items-center justify-center">
                  {resource.title}
                </div>

                {/* All-day slot */}
                {showAllDaySlot && (
                  <div className="border-b border-border h-20 p-2 space-y-1">
                    {allDayEvents.map((event) => (
                      <EventItem
                        key={event.id}
                        event={event}
                        onClick={onEventClick}
                        showTime={false}
                      />
                    ))}
                  </div>
                )}

                {/* Time grid */}
                <TimeGrid
                  timeSlots={timeSlots}
                  events={timedEvents}
                  onSlotClick={(time) => onDateClick?.(time, resource.id)}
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
