import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addDays,
  addWeeks,
  addMonths,
  isSameDay,
  isSameMonth,
  isToday,
  format,
  startOfDay,
  endOfDay,
  isWithinInterval,
  areIntervalsOverlapping,
  addMinutes,
  getHours,
  getMinutes,
  setHours,
  setMinutes,
} from 'date-fns';
import type { Locale } from 'date-fns';
import type { DateRange, TimeSlot } from '@/types';

/**
 * Get all days to display in a month view (including padding days)
 */
export function getMonthViewDays(
  date: Date,
  weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0
): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn });

  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
}

/**
 * Get days for a week view
 */
export function getWeekViewDays(
  date: Date,
  weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0
): Date[] {
  const weekStart = startOfWeek(date, { weekStartsOn });
  const weekEnd = endOfWeek(date, { weekStartsOn });

  return eachDayOfInterval({ start: weekStart, end: weekEnd });
}

/**
 * Get the date range for a month view
 */
export function getMonthDateRange(
  date: Date,
  weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0
): DateRange {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const start = startOfWeek(monthStart, { weekStartsOn });
  const end = endOfWeek(monthEnd, { weekStartsOn });

  return { start, end };
}

/**
 * Get the date range for a week view
 */
export function getWeekDateRange(
  date: Date,
  weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0
): DateRange {
  const start = startOfWeek(date, { weekStartsOn });
  const end = endOfWeek(date, { weekStartsOn });

  return { start, end };
}

/**
 * Get the date range for a day view
 */
export function getDayDateRange(date: Date): DateRange {
  return {
    start: startOfDay(date),
    end: endOfDay(date),
  };
}

/**
 * Check if a date is in the current month
 */
export function isDateInMonth(date: Date, month: Date): boolean {
  return isSameMonth(date, month);
}

/**
 * Check if a date is today
 */
export function isDateToday(date: Date): boolean {
  return isToday(date);
}

/**
 * Check if two dates are the same day
 */
export function areDatesEqual(date1: Date, date2: Date): boolean {
  return isSameDay(date1, date2);
}

/**
 * Format a date for display
 */
export function formatDate(
  date: Date,
  formatStr: string,
  locale?: Locale
): string {
  return format(date, formatStr, { locale });
}

/**
 * Navigate to the next period
 */
export function navigateNext(
  date: Date,
  view: 'month' | 'week' | 'day'
): Date {
  switch (view) {
    case 'month':
      return addMonths(date, 1);
    case 'week':
      return addWeeks(date, 1);
    case 'day':
      return addDays(date, 1);
  }
}

/**
 * Navigate to the previous period
 */
export function navigatePrevious(
  date: Date,
  view: 'month' | 'week' | 'day'
): Date {
  switch (view) {
    case 'month':
      return addMonths(date, -1);
    case 'week':
      return addWeeks(date, -1);
    case 'day':
      return addDays(date, -1);
  }
}

/**
 * Generate time slots for a day
 */
export function generateTimeSlots(
  date: Date,
  startHour: number = 0,
  endHour: number = 24,
  slotDuration: number = 30
): TimeSlot[] {
  const slots: TimeSlot[] = [];
  let currentTime = setMinutes(setHours(startOfDay(date), startHour), 0);
  const endTime = setMinutes(setHours(startOfDay(date), endHour), 0);

  while (currentTime < endTime) {
    const slotEnd = addMinutes(currentTime, slotDuration);
    slots.push({
      start: currentTime,
      end: slotEnd,
      hour: getHours(currentTime),
      minute: getMinutes(currentTime),
    });
    currentTime = slotEnd;
  }

  return slots;
}

/**
 * Check if a date is within a date range
 */
export function isDateInRange(date: Date, range: DateRange): boolean {
  return isWithinInterval(date, { start: range.start, end: range.end });
}

/**
 * Check if two date ranges overlap
 */
export function doRangesOverlap(range1: DateRange, range2: DateRange): boolean {
  return areIntervalsOverlapping(
    { start: range1.start, end: range1.end },
    { start: range2.start, end: range2.end }
  );
}

/**
 * Get the week days based on weekStartsOn
 */
export function getWeekDays(
  weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6 = 0,
  locale?: Locale
): string[] {
  const date = new Date();
  const start = startOfWeek(date, { weekStartsOn });
  const days: string[] = [];

  for (let i = 0; i < 7; i++) {
    const day = addDays(start, i);
    days.push(format(day, 'EEE', { locale }));
  }

  return days;
}
