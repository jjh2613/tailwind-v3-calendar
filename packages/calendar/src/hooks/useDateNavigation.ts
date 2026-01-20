import { useState, useCallback } from 'react';
import { navigateNext, navigatePrevious } from '@/core/date/utils';

export function useDateNavigation(
  initialDate: Date,
  view: 'month' | 'week' | 'day'
) {
  const [currentDate, setCurrentDate] = useState(initialDate);

  const goToNext = useCallback(() => {
    setCurrentDate((prev) => navigateNext(prev, view));
  }, [view]);

  const goToPrevious = useCallback(() => {
    setCurrentDate((prev) => navigatePrevious(prev, view));
  }, [view]);

  const goToToday = useCallback(() => {
    setCurrentDate(new Date());
  }, []);

  const goToDate = useCallback((date: Date) => {
    setCurrentDate(date);
  }, []);

  return {
    currentDate,
    goToNext,
    goToPrevious,
    goToToday,
    goToDate,
  };
}
