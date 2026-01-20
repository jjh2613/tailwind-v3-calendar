import React from 'react';
import { format } from 'date-fns';
import type { CalendarEvent } from '@/types';
import type { EventSegment } from '@/core/events/multiDayLayout';
import { cn } from '@/utils/cn';

interface MultiDayEventBarProps {
  segment: EventSegment;
  onClick?: (event: CalendarEvent) => void;
}

export const MultiDayEventBar: React.FC<MultiDayEventBarProps> = ({
  segment,
  onClick,
}) => {
  const { event, startCol, endCol, row } = segment;
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.(event);
  };
  
  const style: React.CSSProperties = {
    gridColumnStart: startCol + 1,
    gridColumnEnd: endCol + 2, // +1 for 1-based, +1 for span
    gridRowStart: row + 1,
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
    zIndex: 10 + row,
  };

  // Check if this is the start or end of the event
  const colSpan = endCol - startCol + 1;

  return (
    <div
      className={cn(
        'h-full mx-0.5 my-0.5 px-2',
        'flex items-center',
        'text-xs font-medium truncate',
        'cursor-pointer hover:opacity-90 transition-opacity',
        'rounded border-l-2'
      )}
      style={style}
      onClick={handleClick}
      title={`${event.title}\n${format(event.start, 'MMM d')} - ${format(event.end, 'MMM d')}`}
    >
      <span className="truncate">
        {colSpan >= 2 ? event.title : '•'}
      </span>
    </div>
  );
};
