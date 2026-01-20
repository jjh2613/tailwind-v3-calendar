// Styles
import './styles/main.css';

// Views
export { MonthView } from './views/MonthView';
export { WeekView } from './views/WeekView';
export { DayView } from './views/DayView';
export { ResourceDayView } from './views/ResourceDayView';

// Types
export type {
  CalendarEvent,
  CalendarResource,
  BaseViewProps,
  MonthViewProps,
  WeekViewProps,
  DayViewProps,
  ResourceDayViewProps,
  DateRange,
  TimeSlot,
  Locale,
  WeekDayHeaderProps,
  DateHeaderProps,
  AllDayEventBarProps,
  MoreIndicatorProps,
  DayCellProps,
  MonthViewComponents,
  WeekViewComponents,
  WeekDayHeaderPropsForWeek,
  TimedEventProps,
  TimeLabelProps,
  DayViewComponents,
  ResourceDayViewComponents,
  ResourceHeaderProps,
} from './types';

// Hooks
export { useCalendarEvents, useDateNavigation } from './hooks';

// Utilities (optional - for advanced users)
export * as dateUtils from './core/date/utils';
export * as eventUtils from './core/events/utils';
export * as resourceUtils from './core/resources/utils';
