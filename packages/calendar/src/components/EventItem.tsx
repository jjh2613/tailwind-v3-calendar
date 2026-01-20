import React from 'react';
import { format } from 'date-fns';
import type { CalendarEvent } from '@/types';
import { cn } from '@/utils/cn';

interface EventItemProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  className?: string;
  showTime?: boolean;
  height?: number; // Pixel height for layout decision
}

export const EventItem: React.FC<EventItemProps> = ({
  event,
  onClick,
  className,
  showTime = false,
  height,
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

  // If height is provided and >= 40px, use vertical layout
  const useVerticalLayout = height !== undefined && height >= 40;

  return (
    <div
      className={cn(
        'px-1.5 py-0.5 text-xs cursor-pointer transition-opacity hover:opacity-80',
        'border-l-2',
        useVerticalLayout
          ? 'flex flex-col justify-start gap-0.5 h-full'
          : 'h-5 flex items-center truncate',
        // Add default rounded if no specific rounding class is provided
        !className?.includes('rounded') && 'rounded',
        className
      )}
      style={style}
      onClick={handleClick}
      title={event.title}
    >
      {showTime && !event.allDay && (
        <span className={cn('font-semibold', useVerticalLayout ? 'block' : 'mr-1')}>
          {format(event.start, 'HH:mm')}
        </span>
      )}
      <span className={cn(useVerticalLayout ? 'line-clamp-2' : 'truncate')}>{event.title}</span>
    </div>
  );
};
