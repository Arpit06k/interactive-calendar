import { useMemo } from 'react';
import { getDaysInMonth, getStartWeekday, formatDate } from '../utils/dateHelpers';

export const useCalendarLogic = (currentYear, currentMonth) => {
  
  const calendarGrid = useMemo(() => {
    const startWeekday = getStartWeekday(currentYear, currentMonth);
    const daysInCurrentMonth = getDaysInMonth(currentYear, currentMonth);
    
    // Determine previous month details
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

    // Determine next month details
    const nextMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const nextYear = currentMonth === 11 ? currentYear + 1 : currentYear;

    // A standard month UI grid either holds 35 or 42 cells. We calculate what is needed
    // so the rows are full.
    const totalCells = Math.ceil((daysInCurrentMonth + startWeekday) / 7) * 7;
    const grid = [];

    // 1. Padding: Previous Month Days
    for (let i = startWeekday - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      grid.push({
        date: formatDate(prevYear, prevMonth, day),
        day: day,
        isCurrentMonth: false,
      });
    }

    // 2. Center: Current Month Days
    for (let day = 1; day <= daysInCurrentMonth; day++) {
      grid.push({
        date: formatDate(currentYear, currentMonth, day),
        day: day,
        isCurrentMonth: true,
      });
    }

    // 3. Padding: Next Month Days
    const remainingCells = totalCells - grid.length;
    for (let day = 1; day <= remainingCells; day++) {
      grid.push({
        date: formatDate(nextYear, nextMonth, day),
        day: day,
        isCurrentMonth: false,
      });
    }

    return grid;
  }, [currentYear, currentMonth]);

  return { calendarGrid };
};
