export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  resourceId?: string;
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  description?: string;
  [key: string]: any;
}

export interface CalendarResource {
  id: string;
  title: string;
  color?: string;
  [key: string]: any;
}

export interface BaseViewProps {
  /**
   * The date to display in the view
   */
  date: Date;

  /**
   * Array of events to display
   */
  events?: CalendarEvent[];

  /**
   * Array of resources (for resource views)
   */
  resources?: CalendarResource[];

  /**
   * Callback when an event is clicked
   */
  onEventClick?: (event: CalendarEvent) => void;

  /**
   * Callback when a date cell is clicked
   */
  onDateClick?: (date: Date, resourceId?: string) => void;

  /**
   * Callback when date range changes
   */
  onDateRangeChange?: (start: Date, end: Date) => void;

  /**
   * Custom class name for the root element
   */
  className?: string;

  /**
   * Height of the calendar (CSS value)
   */
  height?: string | number;

  /**
   * Start of week (0 = Sunday, 1 = Monday, etc.)
   */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;

  /**
   * Locale for date formatting (from date-fns)
   */
  locale?: any;

  /**
   * Show weekends
   */
  showWeekends?: boolean;
}

export interface DateHeaderProps {
  date: Date;
  isToday: boolean;
  isCurrentMonth: boolean;
  onClick?: () => void;
}

export interface AllDayEventBarProps {
  event: CalendarEvent;
  span: number;
  endsInWeek: boolean;
  width: string;
  onClick?: (event: CalendarEvent) => void;
  className?: string;
}

export interface MoreIndicatorProps {
  count: number;
  onClick?: () => void;
}

export interface DayCellProps {
  date: Date;
  isToday: boolean;
  isCurrentMonth: boolean;
  isLastCol: boolean;
  children: React.ReactNode;
}

export interface WeekDayHeaderProps {
  day: string;
  dayIndex: number;
  isLastCol: boolean;
}

export interface MonthViewComponents {
  WeekDayHeader?: React.ComponentType<WeekDayHeaderProps>;
  DateHeader?: React.ComponentType<DateHeaderProps>;
  AllDayEventBar?: React.ComponentType<AllDayEventBarProps>;
  TimedEvent?: React.ComponentType<{
    event: CalendarEvent;
    onClick?: (event: CalendarEvent) => void;
    showTime?: boolean;
  }>;
  MoreIndicator?: React.ComponentType<MoreIndicatorProps>;
  DayCell?: React.ComponentType<DayCellProps>;
}

export interface MonthViewProps extends BaseViewProps {
  /**
   * Show week numbers
   */
  showWeekNumbers?: boolean;

  /**
   * Fixed week count (always show 6 weeks)
   */
  fixedWeekCount?: boolean;

  /**
   * Custom components for rendering
   */
  components?: MonthViewComponents;
}

// WeekView component types
export interface WeekDayHeaderPropsForWeek {
  day: Date;
  isToday: boolean;
  dayIndex: number;
  isLastCol: boolean;
}

export interface TimedEventProps {
  event: CalendarEvent;
  onClick?: (event: CalendarEvent) => void;
  height: number;
  className?: string;
}

export interface TimeLabelProps {
  time: string;
  hour: number;
}

export interface WeekViewComponents {
  WeekDayHeader?: React.ComponentType<WeekDayHeaderPropsForWeek>;
  AllDayEventBar?: React.ComponentType<AllDayEventBarProps>;
  TimedEvent?: React.ComponentType<TimedEventProps>;
  TimeLabel?: React.ComponentType<TimeLabelProps>;
}

export interface WeekViewProps extends BaseViewProps {
  /**
   * Show all day slot
   */
  showAllDaySlot?: boolean;

  /**
   * Start hour (0-23)
   */
  startHour?: number;

  /**
   * End hour (0-23)
   */
  endHour?: number;

  /**
   * Time slot duration in minutes
   */
  slotDuration?: number;

  /**
   * Custom components for rendering
   */
  components?: WeekViewComponents;
}

// DayView component types
export interface DayViewComponents {
  AllDayEvent?: React.ComponentType<{ event: CalendarEvent; onClick?: (event: CalendarEvent) => void }>;
  TimedEvent?: React.ComponentType<TimedEventProps>;
  TimeLabel?: React.ComponentType<TimeLabelProps>;
}

// ResourceDayView component types
export interface ResourceHeaderProps {
  resource: CalendarResource;
  resourceIndex: number;
  isLastCol: boolean;
}

export interface ResourceDayViewComponents {
  ResourceHeader?: React.ComponentType<ResourceHeaderProps>;
  AllDayEvent?: React.ComponentType<{ event: CalendarEvent; onClick?: (event: CalendarEvent) => void }>;
  TimedEvent?: React.ComponentType<TimedEventProps>;
  TimeLabel?: React.ComponentType<TimeLabelProps>;
}

export interface DayViewProps extends BaseViewProps {
  /**
   * Show all day slot
   */
  showAllDaySlot?: boolean;

  /**
   * Start hour (0-23)
   */
  startHour?: number;

  /**
   * End hour (0-23)
   */
  endHour?: number;

  /**
   * Time slot duration in minutes
   */
  slotDuration?: number;

  /**
   * Custom components for rendering
   */
  components?: DayViewComponents;
}

export interface ResourceDayViewProps extends BaseViewProps {
  /**
   * Required: Resources must be provided for resource view
   */
  resources: CalendarResource[];

  /**
   * Show all day slot
   */
  showAllDaySlot?: boolean;

  /**
   * Start hour (0-23)
   */
  startHour?: number;

  /**
   * End hour (0-23)
   */
  endHour?: number;

  /**
   * Time slot duration in minutes
   */
  slotDuration?: number;

  /**
   * Custom components for rendering
   */
  components?: ResourceDayViewComponents;
}

export interface DateRange {
  start: Date;
  end: Date;
}

export interface TimeSlot {
  start: Date;
  end: Date;
  hour: number;
  minute: number;
}

// Locale type from date-fns
export type { Locale } from 'date-fns';
