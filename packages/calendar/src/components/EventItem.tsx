import React from 'react';
import { format } from 'date-fns';
import type { CalendarEvent } from '@/types';
import { cn } from '@/utils/cn';

interface EventItemProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  className?: string;
  showTime?: boolean;
}

export const EventItem: React.FC<EventItemProps> = ({
  event,
  onClick,
  className,
  showTime = false,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.(event);
  };

  const style: React.CSSProperties = {
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderLeftColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
  };

  return (
    <div
      className={cn(
        'rounded px-1.5 py-0.5 text-xs truncate cursor-pointer transition-opacity hover:opacity-80',
        'border-l-2 h-5 flex items-center',
        className
      )}
      style={style}
      onClick={handleClick}
      title={event.title}
    >
      {showTime && !event.allDay && (
        <span className="font-semibold mr-1">
          {format(event.start, 'HH:mm')}
        </span>
      )}
      <span className="truncate">{event.title}</span>
    </div>
  );
};
