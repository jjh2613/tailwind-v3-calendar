import React from 'react';
import type {
  WeekDayHeaderProps,
  DayCellProps,
  DateHeaderProps,
  AllDayEventBarProps,
  MoreIndicatorProps,
  CalendarEvent,
} from '@tw-calendar/calendar';

// Custom Week Day Header - Highlight weekends
export const CustomWeekDayHeader: React.FC<WeekDayHeaderProps> = ({ 
  day, 
  dayIndex,
  isLastCol 
}) => {
  const isWeekend = dayIndex === 0 || dayIndex === 6;
  
  return (
    <div
      className={`
        text-center py-3 font-bold text-sm uppercase tracking-wider
        border-r border-b transition-colors
        ${isLastCol ? 'border-r-0' : ''}
        ${isWeekend 
          ? 'bg-gradient-to-br from-blue-50 to-purple-50 text-blue-700' 
          : 'bg-gray-50 text-gray-700'
        }
      `}
    >
      {day.slice(0, 3)}
    </div>
  );
};

// Custom Day Cell - Rounded corners with hover effect
export const CustomDayCell: React.FC<DayCellProps> = ({ 
  isToday, 
  isCurrentMonth, 
  isLastCol,
  children 
}) => {
  return (
    <div
      className={`
        border rounded-lg overflow-hidden
        transition-all duration-200
        hover:shadow-lg hover:scale-[1.02] hover:z-10
        ${!isCurrentMonth ? 'bg-gray-50 opacity-60' : 'bg-white'}
        ${isToday ? 'ring-2 ring-blue-500 shadow-md' : 'border-gray-200'}
        ${isLastCol ? '' : 'mr-2 mb-2'}
      `}
    >
      {children}
    </div>
  );
};

// Custom Date Header - Large and colorful
export const CustomDateHeader: React.FC<DateHeaderProps> = ({ 
  date, 
  isToday, 
  isCurrentMonth, 
  onClick 
}) => {
  return (
    <div
      className={`
        h-12 px-3 py-2 flex flex-col items-center justify-center
        cursor-pointer transition-all duration-200
        ${!isCurrentMonth ? 'text-gray-400 border-gray-200' : 'text-gray-900 border-gray-300'}
        ${isToday ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white border-transparent' : 'hover:bg-blue-50'}
      `}
      onClick={onClick}
    >
      <div className={`text-xl font-bold ${isToday ? 'text-white' : ''}`}>
        {date.getDate()}
      </div>
      {isToday && (
        <div className="text-[9px] font-medium uppercase tracking-wider">
          Today
        </div>
      )}
    </div>
  );
};

// Custom All Day Event Bar - With icon
export const CustomAllDayEventBar: React.FC<AllDayEventBarProps> = ({ 
  event, 
  width, 
  endsInWeek,
  onClick 
}) => {
  const roundedClass = endsInWeek ? 'rounded-lg' : 'rounded-l-lg';
  
  return (
    <div
      className="h-6 flex cursor-pointer overflow-visible relative"
      style={{ 
        width,
        minWidth: width,
        zIndex: 10,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(event);
      }}
    >
      <div
        className={`
          h-full w-full px-3 py-1 text-xs font-bold
          flex items-center gap-2 shadow-md
          transition-all duration-200 hover:shadow-lg
          ${roundedClass}
        `}
        style={{ 
          background: `linear-gradient(135deg, ${event.color || '#3b82f6'} 0%, ${event.color || '#3b82f6'}dd 100%)`,
          color: 'white',
        }}
      >
        <span className="text-sm">📅</span>
        <span className="truncate">{event.title}</span>
      </div>
    </div>
  );
};

// Custom Timed Event - Card style
interface TimedEventProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  showTime?: boolean;
}

export const CustomTimedEvent: React.FC<TimedEventProps> = ({ 
  event, 
  onClick,
  showTime = true,
}) => {
  const startTime = new Date(event.start).toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  });

  return (
    <div
      className="px-3 py-2 rounded-lg border-l-4 cursor-pointer
                 transition-all duration-200 hover:shadow-md hover:scale-[1.02]
                 bg-white shadow-sm"
      style={{ 
        borderColor: event.color || '#3b82f6',
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(event);
      }}
    >
      <div className="flex items-center gap-2">
        <div 
          className="w-2 h-2 rounded-full" 
          style={{ backgroundColor: event.color }}
        />
        <div className="text-xs font-bold text-gray-900">
          {event.title}
        </div>
      </div>
      {showTime && (
        <div className="text-[10px] text-gray-500 mt-1 ml-4">
          🕐 {startTime}
        </div>
      )}
    </div>
  );
};

// Custom More Indicator - Button style
export const CustomMoreIndicator: React.FC<MoreIndicatorProps> = ({ 
  count, 
  onClick 
}) => {
  return (
    <button
      className="w-full mt-2 px-3 py-2 text-xs font-bold text-blue-600 
                 bg-blue-50 hover:bg-blue-100 rounded-lg
                 transition-all duration-200 hover:shadow-md
                 border border-blue-200"
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      + {count} more event{count > 1 ? 's' : ''} →
    </button>
  );
};
