import React, { useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import type {
  ResourceDayViewProps,
  ResourceHeaderProps,
  TimedEventProps,
  TimeLabelProps,
  CalendarEvent,
} from '@/types';
import { getDayDateRange, generateTimeSlots } from '@/core/date/utils';
import { getEventsForDay, getTimedEvents, getAllDayEvents } from '@/core/events/utils';
import { groupEventsByResource } from '@/core/resources/utils';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import { EventItem } from '@/components/EventItem';
import { cn } from '@/utils/cn';

// Default components
const DefaultResourceHeader: React.FC<ResourceHeaderProps> = ({ resource, isLastCol }) => (
  <div
    className={cn(
      'flex-1 min-w-[200px] p-3 text-center font-semibold border-r border-border',
      isLastCol && 'border-r-0'
    )}
  >
    {resource.title}
  </div>
);

const DefaultAllDayEvent: React.FC<{ event: CalendarEvent; onClick?: (event: CalendarEvent) => void }> = ({
  event,
  onClick,
}) => <EventItem event={event} onClick={onClick} showTime={false} />;

const DefaultTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, height }) => (
  <EventItem event={event} onClick={onClick} showTime={true} height={height} className="h-full overflow-hidden" />
);

const DefaultTimeLabel: React.FC<TimeLabelProps> = ({ time }) => (
  <div className="border-t border-border min-h-[40px] text-xs text-muted-foreground p-2 text-right">
    {time}
  </div>
);

export const ResourceDayView: React.FC<ResourceDayViewProps> = ({
  date,
  events = [],
  resources,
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

  const eventsByResource = useMemo(() => {
    return groupEventsByResource(dayEvents, resources);
  }, [dayEvents, resources]);

  useEffect(() => {
    onDateRangeChange?.(dateRange.start, dateRange.end);
  }, [dateRange.start, dateRange.end]);

  // Get component implementations (custom or default)
  const ResourceHeader = components?.ResourceHeader || DefaultResourceHeader;
  const AllDayEvent = components?.AllDayEvent || DefaultAllDayEvent;
  const TimedEvent = components?.TimedEvent || DefaultTimedEvent;
  const TimeLabel = components?.TimeLabel || DefaultTimeLabel;

  return (
    <div className={cn('tw-calendar tw-calendar-resource-day', className)} style={{ height }}>
      {/* Resource Grid with Time Column */}
      <div className="overflow-auto flex-1 flex flex-col">
        <div className="flex border-b border-border">
          {/* Time column header spacer */}
          <div className="w-16 flex-shrink-0 border-r border-border"></div>

          {/* Resource headers */}
          {resources.map((resource, index) => (
            <ResourceHeader
              key={resource.id}
              resource={resource}
              resourceIndex={index}
              isLastCol={index === resources.length - 1}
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

            {/* All-day events for each resource */}
            {resources.map((resource, index) => {
              const resourceEvents = eventsByResource.get(resource.id) || [];
              const allDayEvents = getAllDayEvents(resourceEvents);

              return (
                <div
                  key={resource.id}
                  className={cn(
                    'flex-1 min-w-[200px] p-2 space-y-1 border-r border-border',
                    index === resources.length - 1 && 'border-r-0'
                  )}
                  style={{ minHeight: '80px' }}
                >
                  {allDayEvents.map((event) => (
                    <AllDayEvent key={event.id} event={event} onClick={onEventClick} />
                  ))}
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
                <TimeLabel key={index} time={slot.minute === 0 ? format(slot.start, 'HH:mm') : ''} hour={slot.hour} />
              ))}
            </div>

            {/* Resource columns */}
            {resources.map((resource, resourceIndex) => {
              const resourceEvents = eventsByResource.get(resource.id) || [];
              const timedEvents = getTimedEvents(resourceEvents);
              const firstSlot = timeSlots[0];
              const slotStartMinutes = firstSlot ? firstSlot.hour * 60 + firstSlot.minute : 0;

              return (
                <div
                  key={resource.id}
                  className={cn(
                    'flex-1 min-w-[200px] border-r border-border relative',
                    resourceIndex === resources.length - 1 && 'border-r-0'
                  )}
                >
                  {/* Time slot lines */}
                  {timeSlots.map((slot, slotIndex) => (
                    <div
                      key={slotIndex}
                      className="border-t border-border min-h-[40px] hover:bg-accent/30 transition-colors cursor-pointer"
                      onClick={() => onDateClick?.(slot.start, resource.id)}
                    />
                  ))}

                  {/* Events overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    {timedEvents.map((event) => {
                      // Calculate position based on time
                      const startMinutes = event.start.getHours() * 60 + event.start.getMinutes();
                      const endMinutes = event.end.getHours() * 60 + event.end.getMinutes();
                      const duration = endMinutes - startMinutes;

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
                          <TimedEvent event={event} onClick={onEventClick} height={Math.max(20, eventHeight)} />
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
