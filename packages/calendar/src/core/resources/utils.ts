import type { CalendarResource, CalendarEvent } from '@/types';

/**
 * Get resource by ID
 */
export function getResourceById(
  resources: CalendarResource[],
  resourceId: string
): CalendarResource | undefined {
  return resources.find((resource) => resource.id === resourceId);
}

/**
 * Group events by resource
 */
export function groupEventsByResource(
  events: CalendarEvent[],
  resources: CalendarResource[]
): Map<string, CalendarEvent[]> {
  const grouped = new Map<string, CalendarEvent[]>();

  // Initialize with all resources
  resources.forEach((resource) => {
    grouped.set(resource.id, []);
  });

  // Group events
  events.forEach((event) => {
    if (event.resourceId) {
      const existing = grouped.get(event.resourceId) || [];
      grouped.set(event.resourceId, [...existing, event]);
    }
  });

  return grouped;
}

/**
 * Get events without a resource (unassigned)
 */
export function getUnassignedEvents(
  events: CalendarEvent[]
): CalendarEvent[] {
  return events.filter((event) => !event.resourceId);
}

/**
 * Sort resources by title
 */
export function sortResourcesByTitle(
  resources: CalendarResource[]
): CalendarResource[] {
  return [...resources].sort((a, b) => a.title.localeCompare(b.title));
}
