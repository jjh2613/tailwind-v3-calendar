import React, { useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import type { DayViewProps, TimedEventProps, TimeLabelProps } from '@/types';
import { getDayDateRange, generateTimeSlots } from '@/core/date/utils';
import { getEventsForDay, getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { EventItem } from '@/components/EventItem';
import { cn } from '@/utils/cn';

// Default components

const DefaultAllDayEvent: React.FC<{ event: any; onClick?: (event: any) => void }> = ({ event, onClick }) => (
  <EventItem event={event} onClick={onClick} showTime={false} />
);

const DefaultTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, height }) => (
  <EventItem event={event} onClick={onClick} showTime={true} height={height} className="h-full overflow-hidden" />
);

const DefaultTimeLabel: React.FC<TimeLabelProps> = ({ time }) => (
  <div className="border-t border-border min-h-[40px] text-xs text-muted-foreground p-2 text-right">
    {time}
  </div>
);

export const DayView: React.FC<DayViewProps> = ({
  date,
  events = [],
  onEventClick,
  onDateClick,
  onDateRangeChange,
  className,
  height,
  showAllDaySlot = true,
  startHour = 0,
  endHour = 24,
  slotDuration = 30,
  components,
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
  }, [dateRange.start, dateRange.end]);

  // Get component implementations (custom or default)
  const AllDayEvent = components?.AllDayEvent || DefaultAllDayEvent;
  const TimedEvent = components?.TimedEvent || DefaultTimedEvent;
  const TimeLabel = components?.TimeLabel || DefaultTimeLabel;

  return (
    <div className={cn('tw-calendar tw-calendar-day', className)} style={{ height }}>
      {/* Day Grid with Time Column */}
      <div className="overflow-auto flex-1 flex flex-col">
        {/* All-day events slot */}
        {showAllDaySlot && allDayEvents.length > 0 && (
          <div className="flex border-b border-border">
            {/* Time column label */}
            <div className="w-16 flex-shrink-0 border-r border-border p-2 text-xs text-muted-foreground text-center">
              All Day
            </div>

            {/* All-day events */}
            <div className="flex-1 p-2 space-y-1">
              {allDayEvents.map((event) => (
                <AllDayEvent key={event.id} event={event} onClick={onEventClick} />
              ))}
            </div>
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

            {/* Day column with time slots */}
            <div className="flex-1 relative">
              {/* Time slots background */}
              {timeSlots.map((slot, index) => (
                <div
                  key={index}
                  className="border-t border-border min-h-[40px] cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => onDateClick?.(slot.start)}
                />
              ))}

              {/* Events overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {timedEvents.map((event) => {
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
                      className="absolute left-0 right-0 px-2 pointer-events-auto"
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
          </div>
        </div>
      </div>
    </div>
  );
};
