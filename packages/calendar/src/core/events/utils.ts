import { isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import type { CalendarEvent, DateRange } from '@/types';

/**
 * Filter events that fall within a date range
 */
export function getEventsInRange(
  events: CalendarEvent[],
  range: DateRange
): CalendarEvent[] {
  return events.filter((event) => {
    const eventStart = event.start;
    const eventEnd = event.end;

    // Check if event overlaps with the range
    return (
      isWithinInterval(eventStart, { start: range.start, end: range.end }) ||
      isWithinInterval(eventEnd, { start: range.start, end: range.end }) ||
      (eventStart <= range.start && eventEnd >= range.end)
    );
  });
}

/**
 * Get events for a specific day
 */
export function getEventsForDay(
  events: CalendarEvent[],
  date: Date
): CalendarEvent[] {
  const dayStart = startOfDay(date);
  const dayEnd = endOfDay(date);

  return getEventsInRange(events, { start: dayStart, end: dayEnd });
}

/**
 * Get events for a specific resource
 */
export function getEventsForResource(
  events: CalendarEvent[],
  resourceId: string
): CalendarEvent[] {
  return events.filter((event) => event.resourceId === resourceId);
}

/**
 * Sort events by start time
 */
export function sortEventsByStart(events: CalendarEvent[]): CalendarEvent[] {
  return [...events].sort((a, b) => a.start.getTime() - b.start.getTime());
}

/**
 * Get all-day events
 */
export function getAllDayEvents(events: CalendarEvent[]): CalendarEvent[] {
  return events.filter((event) => event.allDay);
}

/**
 * Get timed events (non all-day)
 */
export function getTimedEvents(events: CalendarEvent[]): CalendarEvent[] {
  return events.filter((event) => !event.allDay);
}

/**
 * Calculate event position for overlapping events
 * Returns { column, totalColumns } for each event
 */
export function calculateEventLayout(
  events: CalendarEvent[]
): Map<string, { column: number; totalColumns: number }> {
  const sortedEvents = sortEventsByStart(events);
  const layout = new Map<string, { column: number; totalColumns: number }>();
  const columns: CalendarEvent[][] = [];

  sortedEvents.forEach((event) => {
    let placed = false;

    // Try to place in existing column
    for (let i = 0; i < columns.length; i++) {
      const column = columns[i];
      const lastEvent = column[column.length - 1];

      // Check if this event doesn't overlap with the last event in this column
      if (lastEvent.end <= event.start) {
        column.push(event);
        placed = true;
        break;
      }
    }

    // Create new column if not placed
    if (!placed) {
      columns.push([event]);
    }
  });

  // Assign layout info to each event
  sortedEvents.forEach((event) => {
    let columnIndex = 0;
    for (let i = 0; i < columns.length; i++) {
      if (columns[i].includes(event)) {
        columnIndex = i;
        break;
      }
    }

    // Find how many columns this event group has
    let maxColumns = 1;
    columns.forEach((column) => {
      column.forEach((colEvent) => {
        if (
          colEvent.id !== event.id &&
          ((event.start >= colEvent.start && event.start < colEvent.end) ||
            (event.end > colEvent.start && event.end <= colEvent.end) ||
            (event.start <= colEvent.start && event.end >= colEvent.end))
        ) {
          maxColumns = Math.max(maxColumns, columns.length);
        }
      });
    });

    layout.set(event.id, {
      column: columnIndex,
      totalColumns: columns.length,
    });
  });

  return layout;
}

/**
 * Group events by date (useful for month view)
 * For multi-day events, the event will appear on all days it spans
 */
export function groupEventsByDate(
  events: CalendarEvent[]
): Map<string, CalendarEvent[]> {
  const grouped = new Map<string, CalendarEvent[]>();

  events.forEach((event) => {
    const eventStart = startOfDay(event.start);
    const eventEnd = startOfDay(event.end);
    
    // If event spans multiple days, add it to all days
    let currentDay = eventStart;
    while (currentDay <= eventEnd) {
      const dateKey = currentDay.toISOString();
      const existing = grouped.get(dateKey) || [];
      grouped.set(dateKey, [...existing, event]);
      
      // Move to next day
      currentDay = new Date(currentDay);
      currentDay.setDate(currentDay.getDate() + 1);
    }
  });

  return grouped;
}
