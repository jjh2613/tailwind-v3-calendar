import React from 'react';
import { format } from 'date-fns';
import type {
  WeekDayHeaderProps,
  DayCellProps,
  DateHeaderProps,
  AllDayEventBarProps,
  MoreIndicatorProps,
  CalendarEvent,
  WeekDayHeaderPropsForWeek,
  TimedEventProps,
  TimeLabelProps,
  ResourceHeaderProps,
} from '@tw-calendar/calendar';

// Helper function for conditional classes
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

// Custom Week Day Header - Highlight weekends
export const CustomWeekDayHeader: React.FC<WeekDayHeaderProps> = ({ day, dayIndex, isLastCol }) => {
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
  children,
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
  onClick,
}) => {
  return (
    <div
      className={`
        h-12 px-3 py-2 flex flex-col items-center justify-center
        cursor-pointer transition-all duration-200
        ${!isCurrentMonth ? 'text-gray-400 border-gray-200' : 'text-gray-900 border-gray-300'}
        ${isToday
          ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white border-transparent'
          : 'hover:bg-blue-50'
        }
      `}
      onClick={onClick}
    >
      <div className={`text-xl font-bold ${isToday ? 'text-white' : ''}`}>{date.getDate()}</div>
      {isToday && <div className="text-[9px] font-medium uppercase tracking-wider">Today</div>}
    </div>
  );
};

// Custom All Day Event Bar - With icon
export const CustomAllDayEventBar: React.FC<AllDayEventBarProps> = ({
  event,
  width,
  endsInWeek,
  onClick,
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
          background: `linear-gradient(135deg, ${event.color || '#3b82f6'} 0%, ${event.color || '#3b82f6'
            }dd 100%)`,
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
export const CustomTimedEvent: React.FC<{
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  showTime?: boolean;
}> = ({ event, onClick, showTime = true }) => {
  const startTime = new Date(event.start).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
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
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: event.color }} />
        <div className="text-xs font-bold text-gray-900">{event.title}</div>
      </div>
      {showTime && <div className="text-[10px] text-gray-500 mt-1 ml-4">🕐 {startTime}</div>}
    </div>
  );
};

// Custom More Indicator - Button style
export const CustomMoreIndicator: React.FC<MoreIndicatorProps> = ({ count, onClick }) => {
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

// ==================== WeekView Custom Components ====================

// Custom Week Day Header for WeekView - Gradient style
export const CustomWeekViewDayHeader: React.FC<WeekDayHeaderPropsForWeek> = ({
  day,
  isToday,
  isLastCol,
}) => {
  return (
    <div
      className={`
        flex-1 text-center p-3 border-r border-border
        ${isLastCol ? 'border-r-0' : ''}
        ${isToday
          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
          : 'bg-gradient-to-br from-gray-50 to-gray-100'
        }
      `}
    >
      <div className={`text-xs font-medium mb-1 ${isToday ? 'text-white' : 'text-gray-500'}`}>
        {format(day, 'EEE')}
      </div>
      <div className={`text-2xl font-bold ${isToday ? 'text-white' : 'text-gray-800'}`}>
        {format(day, 'd')}
      </div>
    </div>
  );
};

// Custom Timed Event for WeekView - Card style with better vertical layout
export const CustomWeekTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, height }) => {
  const style: React.CSSProperties = {
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
  };

  const useVerticalLayout = height >= 40;

  return (
    <div
      className={`
        rounded-lg shadow-sm cursor-pointer transition-all
        border-l-4 px-2 py-1 h-full
        hover:shadow-md hover:scale-[1.02]
        ${useVerticalLayout ? 'flex flex-col gap-1' : 'flex items-center gap-2 truncate'}
      `}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(event);
      }}
      title={event.title}
    >
      {!event.allDay && (
        <div className={`text-xs font-bold ${useVerticalLayout ? '' : 'flex-shrink-0'}`}>
          {format(event.start, 'HH:mm')}
        </div>
      )}
      <div className={`text-xs font-medium ${useVerticalLayout ? 'line-clamp-3' : 'truncate'}`}>
        {event.title}
      </div>
      {useVerticalLayout && (
        <div className="text-[10px] opacity-80 mt-auto">
          {format(event.start, 'HH:mm')} - {format(event.end, 'HH:mm')}
        </div>
      )}
    </div>
  );
};

// Custom Time Label - Circular style
export const CustomTimeLabel: React.FC<TimeLabelProps> = ({ time }) => {
  if (!time) return <div className="border-t border-border min-h-[40px]" />;

  return (
    <div className="border-t border-border min-h-[40px] flex items-center justify-center">
      <div className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
        {time}
      </div>
    </div>
  );
};

// ============================================
// DayView Custom Components
// ============================================

// Custom All Day Event for DayView - Full width card style
export const CustomDayAllDayEvent: React.FC<{ event: CalendarEvent; onClick?: (event: CalendarEvent) => void }> = ({
  event,
  onClick,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.(event);
  };

  const style: React.CSSProperties = {
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
  };

  return (
    <div
      className="px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-lg border-l-4"
      style={style}
      onClick={handleClick}
    >
      <div className="font-semibold text-sm">{event.title}</div>
      {event.description && (
        <div className="text-xs opacity-90 mt-1">{event.description}</div>
      )}
    </div>
  );
};

// Custom Timed Event for DayView - Same as WeekView
export const CustomDayTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, height }) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.(event);
  };

  const style: React.CSSProperties = {
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderLeftColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
  };

  const useVerticalLayout = height !== undefined && height >= 40;

  return (
    <div
      className={cn(
        'rounded-lg px-2 py-1 text-xs cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-md',
        'border-l-4',
        useVerticalLayout
          ? 'flex flex-col justify-start gap-0.5 h-full'
          : 'h-5 flex items-center truncate',
        'overflow-hidden',
      )}
      style={style}
      onClick={handleClick}
      title={event.title}
    >
      {useVerticalLayout && (
        <span className="font-semibold text-[0.6rem] opacity-80">
          {format(event.start, 'HH:mm')} - {format(event.end, 'HH:mm')}
        </span>
      )}
      <span className={cn('font-medium', useVerticalLayout ? 'line-clamp-2' : 'truncate')}>
        {event.title}
      </span>
    </div>
  );
};

// Custom Time Label for DayView - Bold style
export const CustomDayTimeLabel: React.FC<TimeLabelProps> = ({ time }) => (
  <div className="border-t border-border min-h-[40px] text-xs font-bold text-purple-600 dark:text-purple-400 p-2 text-right">
    {time}
  </div>
);

// ============================================
// ResourceDayView Custom Components
// ============================================

// Custom Resource Header - Gradient style with icon
export const CustomResourceHeader: React.FC<ResourceHeaderProps> = ({ resource, isLastCol }) => (
  <div
    className={cn(
      'flex-1 min-w-[200px] p-4 text-center border-r border-border',
      'bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950',
      isLastCol && 'border-r-0'
    )}
  >
    <div className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
      {resource.title}
    </div>
    {resource.subtitle && (
      <div className="text-xs text-muted-foreground mt-1">{resource.subtitle}</div>
    )}
  </div>
);

// Custom All Day Event for ResourceDayView - Compact card style
export const CustomResourceAllDayEvent: React.FC<{ event: CalendarEvent; onClick?: (event: CalendarEvent) => void }> = ({
  event,
  onClick,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.(event);
  };

  const style: React.CSSProperties = {
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
  };

  return (
    <div
      className="px-2 py-1 rounded-md cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-md border-l-2"
      style={style}
      onClick={handleClick}
    >
      <div className="text-xs font-medium truncate">{event.title}</div>
    </div>
  );
};

// Custom Timed Event for ResourceDayView - Same as DayView
export const CustomResourceTimedEvent: React.FC<TimedEventProps> = ({ event, onClick, height }) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.(event);
  };

  const style: React.CSSProperties = {
    backgroundColor: event.backgroundColor || event.color || '#3b82f6',
    borderLeftColor: event.borderColor || event.color || '#2563eb',
    color: event.textColor || '#ffffff',
  };

  const useVerticalLayout = height !== undefined && height >= 40;

  return (
    <div
      className={cn(
        'rounded-lg px-2 py-1 text-xs cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:shadow-md',
        'border-l-4',
        useVerticalLayout
          ? 'flex flex-col justify-start gap-0.5 h-full'
          : 'h-5 flex items-center truncate',
        'overflow-hidden',
      )}
      style={style}
      onClick={handleClick}
      title={event.title}
    >
      {useVerticalLayout && (
        <span className="font-semibold text-[0.6rem] opacity-80">
          {format(event.start, 'HH:mm')} - {format(event.end, 'HH:mm')}
        </span>
      )}
      <span className={cn('font-medium', useVerticalLayout ? 'line-clamp-2' : 'truncate')}>
        {event.title}
      </span>
    </div>
  );
};

// Custom Time Label for ResourceDayView - Highlighted style
export const CustomResourceTimeLabel: React.FC<TimeLabelProps> = ({ time }) => (
  <div className="border-t border-border min-h-[40px] flex items-center justify-center">
    {time && (
      <div className="bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
        {time}
      </div>
    )}
  </div>
);
