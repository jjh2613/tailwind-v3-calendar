import React from 'react';
import { isSameDay, startOfDay } from 'date-fns';
import type { CalendarEvent } from '@/types';
import { EventItem } from './EventItem';
import { cn } from '@/utils/cn';

interface DayCellProps {
  date: Date;
  events: CalendarEvent[];
  isCurrentMonth?: boolean;
  isToday?: boolean;
  onDateClick?: (date: Date) => void;
  onEventClick?: (event: CalendarEvent) => void;
  className?: string;
  maxEventsToShow?: number;
}

export const DayCell: React.FC<DayCellProps> = ({
  date,
  events,
  isCurrentMonth = true,
  isToday = false,
  onDateClick,
  onEventClick,
  className,
  maxEventsToShow = 3,
}) => {
  const handleCellClick = () => {
    onDateClick?.(date);
  };

  // 이벤트를 올데이와 일반 이벤트로 분리
  const allDayEvents = events.filter((e) => e.allDay);
  const timedEvents = events.filter((e) => !e.allDay);

  // 올데이 이벤트를 먼저, 그 다음 시간 이벤트
  const sortedEvents = [...allDayEvents, ...timedEvents];
  
  const visibleEvents = sortedEvents.slice(0, maxEventsToShow);
  const remainingCount = sortedEvents.length - maxEventsToShow;

  // 이벤트가 이 날짜에서 시작하는지 확인
  const isEventStart = (event: CalendarEvent) => {
    return isSameDay(startOfDay(event.start), startOfDay(date));
  };

  // 이벤트가 이 날짜에서 끝나는지 확인
  const isEventEnd = (event: CalendarEvent) => {
    return isSameDay(startOfDay(event.end), startOfDay(date));
  };

  // 이벤트가 여러 날짜에 걸쳐있는지 확인
  const isMultiDay = (event: CalendarEvent) => {
    return !isSameDay(startOfDay(event.start), startOfDay(event.end));
  };

  return (
    <div
      className={cn(
        'tw-calendar-cell min-h-[100px] p-2 cursor-pointer hover:bg-accent/50 transition-colors',
        !isCurrentMonth && 'bg-muted/30 text-muted-foreground',
        isToday && 'bg-primary/10',
        className
      )}
      onClick={handleCellClick}
    >
      <div
        className={cn(
          'text-sm font-medium mb-1',
          isToday &&
            'w-6 h-6 flex items-center justify-center rounded-full bg-primary text-primary-foreground'
        )}
      >
        {date.getDate()}
      </div>
      <div className="space-y-1">
        {visibleEvents.map((event) => {
          const multiDay = isMultiDay(event);
          const eventStart = isEventStart(event);
          const eventEnd = isEventEnd(event);
          
          // 여러 날짜 이벤트의 경우 시각적 표시 추가
          let eventTitle = event.title;
          if (multiDay && event.allDay) {
            if (eventStart) {
              eventTitle = `▶ ${event.title}`;
            } else if (eventEnd) {
              eventTitle = `${event.title} ◀`;
            } else {
              eventTitle = `━ ${event.title}`;
            }
          }

          return (
            <EventItem
              key={event.id}
              event={{ ...event, title: eventTitle }}
              onClick={onEventClick}
              showTime={!event.allDay}
              className={cn(
                multiDay && event.allDay && 'font-semibold'
              )}
            />
          );
        })}
        {remainingCount > 0 && (
          <div className="text-xs text-muted-foreground font-medium">
            +{remainingCount} more
          </div>
        )}
      </div>
    </div>
  );
};
