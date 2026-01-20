import { useMemo } from 'react';
import type { CalendarEvent, DateRange } from '@/types';
import { getEventsInRange, sortEventsByStart } from '@/core/events/utils';

export function useCalendarEvents(
  events: CalendarEvent[] = [],
  dateRange: DateRange
) {
  const filteredEvents = useMemo(() => {
    return getEventsInRange(events, dateRange);
  }, [events, dateRange]);

  const sortedEvents = useMemo(() => {
    return sortEventsByStart(filteredEvents);
  }, [filteredEvents]);

  return {
    events: sortedEvents,
    filteredEvents,
  };
}
