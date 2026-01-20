# Multi-Day Events Implementation

## Overview

This library now supports **continuous multi-day event bars** similar to FullCalendar. Events that span multiple days are displayed as a single continuous bar across the calendar, rather than appearing as separate events on each day.

## Visual Design

```
┌────────┬────────┬────────┬────────┬────────┬────────┬────────┐
│ Sun    │ Mon    │ Tue    │ Wed    │ Thu    │ Fri    │ Sat    │
├────────┼────────┼────────┼────────┼────────┼────────┼────────┤
│   15   │   16   │   17   │   18   │   19   │   20   │   21   │
│        ├────────┴────────┴────────┴────────┴────────┤        │
│        │ ████████ Conference (Mon-Fri) ████████████ │        │
│        ├─────────────────────────────────────────────┤        │
└────────┴────────┴────────┴────────┴────────┴────────┴────────┘
```

## Architecture

### 1. Multi-Day Layout Engine (`multiDayLayout.ts`)

The core algorithm handles:

**Event Segmentation**

- Splits events that span multiple weeks into separate segments
- Each segment represents one week's portion of an event
- Calculates start/end column positions (0-6 for Sun-Sat)

**Overlap Detection**

- Detects when events occupy the same date range
- Assigns different rows to overlapping events
- Prevents visual collisions

**Row Assignment**

- Uses a greedy algorithm to pack events efficiently
- Prioritizes longer events first
- Minimizes total rows needed

### 2. Event Bar Component (`MultiDayEventBar.tsx`)

Renders individual event segments:

- Uses CSS Grid positioning (`grid-column-start/end`)
- Displays as a horizontal bar with consistent styling
- Shows event title (truncates if space is limited)
- Includes hover effects and tooltips

### 3. MonthView Integration

The MonthView component:

- Separates all-day and timed events
- Renders multi-day events in an overlay layer
- Positions timed events below the multi-day bars
- Dynamically adjusts cell heights based on event count

## Key Algorithms

### Event Splitting

```typescript
function splitEventIntoWeekSegments(event, firstDay, lastDay, weekStartsOn) {
  // 1. Calculate which weeks the event spans
  // 2. For each week, determine start/end columns
  // 3. Create a segment object for each week portion
  // 4. Return array of segments
}
```

### Row Assignment

```typescript
function assignRowsToSegments(segments) {
  // 1. Group segments by week
  // 2. Sort by start column, then by span length
  // 3. For each segment:
  //    - Try to place in an existing row (no overlap)
  //    - If can't fit, create a new row
  // 4. Return segments with row numbers assigned
}
```

### Overlap Detection

```typescript
function segmentsOverlap(seg1, seg2) {
  // Check if two segments are in the same week
  // and if their column ranges overlap
  return sameWeek && columnsOverlap;
}
```

## CSS Grid Layout

The multi-day events use CSS Grid for precise positioning:

```typescript
style={{
  gridColumnStart: startCol + 1,  // 1-based grid
  gridColumnEnd: endCol + 2,       // Span calculation
  gridRow: row + 2,                 // Account for date row
  zIndex: 10 + row,                 // Stack order
}}
```

## Performance Considerations

### Optimizations

1. **Memoization**: All layout calculations are memoized with `useMemo`
2. **Efficient Sorting**: Events sorted once, reused throughout
3. **Lazy Evaluation**: Segments calculated only for visible weeks
4. **Minimal Re-renders**: Pure components with proper dependencies

### Complexity

- Event Splitting: O(n \* w) where n = events, w = weeks spanned
- Row Assignment: O(n \* r) where r = max rows
- Rendering: O(s) where s = total segments

For typical use cases (< 100 events, < 10 rows), performance is excellent.

## Usage Examples

### Basic Multi-Day Event

```tsx
const events = [
  {
    id: '1',
    title: 'Conference',
    start: new Date(2024, 0, 15), // Jan 15
    end: new Date(2024, 0, 18), // Jan 18
    allDay: true,
    color: '#ef4444',
  },
];

<MonthView date={new Date(2024, 0, 1)} events={events} />;
```

### Multi-Week Event

```tsx
const events = [
  {
    id: '1',
    title: 'Sprint',
    start: new Date(2024, 0, 20), // Spans 2 weeks
    end: new Date(2024, 0, 31),
    allDay: true,
    color: '#3b82f6',
  },
];
```

### Multiple Overlapping Events

```tsx
const events = [
  {
    id: '1',
    title: 'Conference A',
    start: new Date(2024, 0, 15),
    end: new Date(2024, 0, 20),
    allDay: true,
    color: '#ef4444',
  },
  {
    id: '2',
    title: 'Training',
    start: new Date(2024, 0, 17), // Overlaps with Conference A
    end: new Date(2024, 0, 22),
    allDay: true,
    color: '#3b82f6',
  },
];
// These will be displayed in separate rows
```

## Styling

### Default Styles

Multi-day event bars have:

- Left border (4px) for visual emphasis
- Rounded corners
- Shadow for depth
- Hover effects (brightness change)
- Truncated text with ellipsis

### Customization

Override via event properties:

```tsx
{
  id: '1',
  title: 'Important Event',
  start: startDate,
  end: endDate,
  allDay: true,
  backgroundColor: '#fecaca',
  borderColor: '#dc2626',
  textColor: '#7f1d1d',
}
```

Or with CSS:

```css
.tw-calendar-month .multi-day-event-bar {
  /* Your custom styles */
}
```

## Edge Cases Handled

1. **Events crossing month boundaries**: Properly clipped to grid
2. **Single-day "multi-day" events**: Rendered as single cell
3. **Very long events (weeks/months)**: Split into multiple segments
4. **Maximum row limits**: Can be configured per week
5. **Narrow columns**: Text truncation with tooltip

## Future Enhancements

Possible improvements:

1. **Drag & Drop**: Allow dragging events to resize/move
2. **Event Resizing**: Visual handles for changing duration
3. **Virtual Scrolling**: For calendars with many events
4. **Grouping**: Stack similar events together
5. **Custom Renderers**: Allow users to provide custom event bar components

## Comparison with Simple Approach

### Before (Simple)

- Events appear separately on each day
- Uses `▶`, `━`, `◀` symbols to indicate continuation
- Each cell manages its own events
- Simpler implementation

### After (Continuous Bars)

- Single visual bar spans multiple days
- More intuitive visualization
- Complex layout algorithm required
- Better for dense calendars

## Technical Decisions

### Why CSS Grid?

- Precise column positioning
- Native browser support
- Performance benefits
- Easy responsive adjustments

### Why Overlay Layer?

- Separation of concerns (dates vs events)
- Easier z-index management
- Prevents layout shifting
- Cleaner code structure

### Why Separate Timed Events?

- Multi-day bars work best for all-day events
- Timed events shown below for clarity
- Reduces visual complexity
- Matches user expectations

## Troubleshooting

### Events Not Appearing

- Ensure `allDay: true` is set for multi-day events
- Check date range is within calendar view
- Verify event has valid start/end dates

### Overlapping Issues

- Check event colors have sufficient contrast
- Verify row assignment algorithm
- Consider reducing max events per week

### Performance Issues

- Reduce number of visible events
- Implement pagination or filtering
- Use `useMemo` for expensive calculations
- Consider virtualization for large datasets

## Testing

Key scenarios to test:

1. Single-day events
2. Multi-day events (2-7 days)
3. Multi-week events
4. Overlapping events (2-5 simultaneous)
5. Month boundary crossing
6. Weekend-only events
7. Very long events (30+ days)

## References

- [FullCalendar Multi-Day Algorithm](https://fullcalendar.io/)
- [CSS Grid Layout Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [React Performance Optimization](https://react.dev/learn/render-and-commit)
