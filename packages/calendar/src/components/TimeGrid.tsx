import React from 'react';
import { format } from 'date-fns';
import type { TimeSlot, CalendarEvent } from '@/types';
import { EventItem } from './EventItem';
import { cn } from '@/utils/cn';

interface TimeGridProps {
  timeSlots: TimeSlot[];
  events: CalendarEvent[];
  onSlotClick?: (time: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
  className?: string;
}

export const TimeGrid: React.FC<TimeGridProps> = ({
  timeSlots,
  events,
  onSlotClick,
  onEventClick,
  className,
}) => {
  return (
    <div className={cn('relative', className)}>
      {timeSlots.map((slot, index) => (
        <div
          key={index}
          className="border-t border-border min-h-[40px] flex hover:bg-accent/30 transition-colors"
          onClick={() => onSlotClick?.(slot.start)}
        >
          <div className="w-16 flex-shrink-0 text-xs text-muted-foreground p-2 text-right">
            {slot.minute === 0 && format(slot.start, 'HH:mm')}
          </div>
          <div className="flex-1 relative">
            {/* Events will be positioned absolutely here */}
          </div>
        </div>
      ))}
      
      {/* Render events with absolute positioning */}
      <div className="absolute inset-0 left-16 pointer-events-none">
        {events.map((event) => {
          // Calculate position based on time
          const startMinutes =
            event.start.getHours() * 60 + event.start.getMinutes();
          const endMinutes = event.end.getHours() * 60 + event.end.getMinutes();
          const duration = endMinutes - startMinutes;
          
          const firstSlot = timeSlots[0];
          const slotStartMinutes =
            firstSlot.hour * 60 + firstSlot.minute;
          
          const top = ((startMinutes - slotStartMinutes) / 30) * 40; // 40px per 30min slot
          const height = (duration / 30) * 40;

          return (
            <div
              key={event.id}
              className="absolute left-0 right-0 px-1 pointer-events-auto"
              style={{
                top: `${top}px`,
                height: `${height}px`,
              }}
            >
              <EventItem
                event={event}
                onClick={onEventClick}
                showTime={true}
                className="h-full overflow-hidden"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
