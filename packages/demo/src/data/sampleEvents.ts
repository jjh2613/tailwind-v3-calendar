import { addDays, addHours, setHours, setMinutes, startOfDay } from 'date-fns';
import type { CalendarEvent } from '@tw-calendar/calendar';

const today = new Date();
const tomorrow = addDays(today, 1);
const nextWeek = addDays(today, 7);

export const sampleEvents: CalendarEvent[] = [
  // 단일 날짜 이벤트들
  {
    id: '1',
    title: 'Team Meeting',
    start: setMinutes(setHours(today, 9), 0),
    end: setMinutes(setHours(today, 10), 0),
    color: '#3b82f6',
    description: 'Weekly team sync',
  },
  {
    id: '2',
    title: 'Lunch Break',
    start: setMinutes(setHours(today, 12), 0),
    end: setMinutes(setHours(today, 13), 0),
    color: '#10b981',
  },
  {
    id: '3',
    title: 'Client Presentation',
    start: setMinutes(setHours(today, 14), 0),
    end: setMinutes(setHours(today, 15), 30),
    color: '#f59e0b',
    resourceId: 'room-1',
  },
  {
    id: '4',
    title: 'Code Review',
    start: setMinutes(setHours(tomorrow, 10), 0),
    end: setMinutes(setHours(tomorrow, 11), 0),
    color: '#8b5cf6',
    resourceId: 'room-2',
  },
  {
    id: '6',
    title: 'Sprint Planning',
    start: setMinutes(setHours(addDays(today, 2), 9), 0),
    end: setMinutes(setHours(addDays(today, 2), 11), 0),
    color: '#06b6d4',
  },
  {
    id: '7',
    title: 'Design Workshop',
    start: setMinutes(setHours(addDays(today, 3), 13), 0),
    end: setMinutes(setHours(addDays(today, 3), 16), 0),
    color: '#ec4899',
    resourceId: 'room-1',
  },
  {
    id: '8',
    title: '1-on-1 Meeting',
    start: setMinutes(setHours(addDays(today, 4), 15), 0),
    end: setMinutes(setHours(addDays(today, 4), 15), 30),
    color: '#6366f1',
    resourceId: 'room-2',
  },
  
  // 여러 날짜에 걸친 이벤트들
  {
    id: '5',
    title: '🎪 Tech Conference (3 days)',
    start: startOfDay(nextWeek),
    end: startOfDay(addDays(nextWeek, 3)),
    allDay: true,
    color: '#ef4444',
    description: 'Annual tech conference',
  },
  {
    id: '9',
    title: '✈️ Business Trip to Seoul',
    start: startOfDay(addDays(today, 5)),
    end: startOfDay(addDays(today, 8)),
    allDay: true,
    color: '#8b5cf6',
    description: 'Client meetings in Seoul',
  },
  {
    id: '10',
    title: '🏖️ Team Building Retreat',
    start: startOfDay(addDays(today, -3)),
    end: startOfDay(addDays(today, -1)),
    allDay: true,
    color: '#14b8a6',
    description: 'Annual team retreat',
  },
  {
    id: '11',
    title: '📚 Training Workshop (2 days)',
    start: startOfDay(addDays(today, 10)),
    end: startOfDay(addDays(today, 12)),
    allDay: true,
    color: '#f59e0b',
    description: 'React & TypeScript training',
  },
  {
    id: '12',
    title: '🎯 Sprint Week',
    start: startOfDay(addDays(today, 14)),
    end: startOfDay(addDays(today, 19)),
    allDay: true,
    color: '#06b6d4',
    description: 'Intense development sprint',
  },
  {
    id: '13',
    title: '🎨 Design System Update',
    start: startOfDay(tomorrow),
    end: startOfDay(addDays(tomorrow, 2)),
    allDay: true,
    color: '#ec4899',
    description: 'Updating design tokens and components',
  },
  {
    id: '14',
    title: '🚀 Product Launch Week',
    start: startOfDay(addDays(today, -7)),
    end: startOfDay(addDays(today, -4)),
    allDay: true,
    color: '#a855f7',
    description: 'New product launch activities',
  },
];
