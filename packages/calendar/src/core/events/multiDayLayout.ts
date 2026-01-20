import { startOfDay, addDays } from 'date-fns';
import type { CalendarEvent } from '@/types';

export interface EventSegment {
  event: CalendarEvent;
  startCol: number; // 0-6 (week day index)
  endCol: number;   // 0-6
  weekIndex: number; // which week row this segment is in
  row: number;       // which row within the week (for stacking)
}

/**
 * Calculate which week a date belongs to in the month grid
 */
function getWeekIndex(date: Date, firstDayOfGrid: Date): number {
  const daysDiff = Math.floor(
    (startOfDay(date).getTime() - startOfDay(firstDayOfGrid).getTime()) / 
    (1000 * 60 * 60 * 24)
  );
  return Math.floor(daysDiff / 7);
}

/**
 * Calculate day of week index (0-6)
 */
function getDayOfWeekIndex(date: Date, weekStartsOn: number): number {
  const day = date.getDay();
  return (day - weekStartsOn + 7) % 7;
}

/**
 * Split multi-day events into week segments
 */
export function splitEventIntoWeekSegments(
  event: CalendarEvent,
  firstDayOfGrid: Date,
  lastDayOfGrid: Date,
  weekStartsOn: number
): EventSegment[] {
  const segments: EventSegment[] = [];
  const eventStart = startOfDay(event.start);
  const eventEnd = startOfDay(event.end);

  // Clamp to grid bounds
  const gridStart = startOfDay(firstDayOfGrid);
  const gridEnd = startOfDay(lastDayOfGrid);
  
  let currentStart = eventStart < gridStart ? gridStart : eventStart;
  const finalEnd = eventEnd > gridEnd ? gridEnd : eventEnd;

  if (currentStart > gridEnd || finalEnd < gridStart) {
    return segments; // Event is outside the grid
  }

  while (currentStart <= finalEnd) {
    const weekIndex = getWeekIndex(currentStart, firstDayOfGrid);
    const startCol = getDayOfWeekIndex(currentStart, weekStartsOn);
    
    // Calculate end of this week segment
    const weekEnd = addDays(currentStart, 6 - startCol);
    const segmentEnd = weekEnd < finalEnd ? weekEnd : finalEnd;
    const endCol = getDayOfWeekIndex(segmentEnd, weekStartsOn);

    segments.push({
      event,
      startCol,
      endCol,
      weekIndex,
      row: 0, // Will be calculated later
    });

    // Move to next week
    currentStart = addDays(segmentEnd, 1);
  }

  return segments;
}

/**
 * Check if two segments overlap in time
 */
function segmentsOverlap(seg1: EventSegment, seg2: EventSegment): boolean {
  if (seg1.weekIndex !== seg2.weekIndex) return false;
  
  // Check if columns overlap
  return !(seg1.endCol < seg2.startCol || seg1.startCol > seg2.endCol);
}

/**
 * Assign rows to segments to avoid overlaps
 */
export function assignRowsToSegments(segments: EventSegment[]): EventSegment[] {
  // Group by week
  const weekGroups = new Map<number, EventSegment[]>();
  segments.forEach(seg => {
    if (!weekGroups.has(seg.weekIndex)) {
      weekGroups.set(seg.weekIndex, []);
    }
    weekGroups.get(seg.weekIndex)!.push(seg);
  });

  // Process each week
  weekGroups.forEach((weekSegments) => {
    // Sort by start column, then by span length (longer first)
    weekSegments.sort((a, b) => {
      if (a.startCol !== b.startCol) return a.startCol - b.startCol;
      return (b.endCol - b.startCol) - (a.endCol - a.startCol);
    });

    // Assign rows
    const rows: EventSegment[][] = [];
    
    weekSegments.forEach(segment => {
      let placed = false;
      
      // Try to place in existing row
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const hasOverlap = row.some(s => segmentsOverlap(segment, s));
        
        if (!hasOverlap) {
          segment.row = i;
          row.push(segment);
          placed = true;
          break;
        }
      }
      
      // Create new row if needed
      if (!placed) {
        segment.row = rows.length;
        rows.push([segment]);
      }
    });
  });

  return segments;
}

/**
 * Get all event segments for a month grid
 */
export function getEventSegments(
  events: CalendarEvent[],
  firstDayOfGrid: Date,
  lastDayOfGrid: Date,
  weekStartsOn: number
): EventSegment[] {
  const allSegments: EventSegment[] = [];

  events.forEach(event => {
    const segments = splitEventIntoWeekSegments(
      event,
      firstDayOfGrid,
      lastDayOfGrid,
      weekStartsOn
    );
    allSegments.push(...segments);
  });

  // Assign rows to avoid overlaps
  return assignRowsToSegments(allSegments);
}

/**
 * Calculate maximum rows needed for each week
 */
export function getMaxRowsPerWeek(segments: EventSegment[]): Map<number, number> {
  const maxRows = new Map<number, number>();
  
  segments.forEach(seg => {
    const currentMax = maxRows.get(seg.weekIndex) || 0;
    maxRows.set(seg.weekIndex, Math.max(currentMax, seg.row + 1));
  });
  
  return maxRows;
}
