import { useState, useCallback } from 'react';

export const useDateSelection = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const onDateClick = useCallback((dateStr) => {
    // If both exist, a new click resets the selection
    if (startDate && endDate) {
      setStartDate(dateStr);
      setEndDate(null);
      return;
    }

    // If only start date exists
    if (startDate && !endDate) {
      const startTime = new Date(startDate).getTime();
      const clickTime = new Date(dateStr).getTime();
      
      // If clicked date is before start date, swap them
      if (clickTime < startTime) {
        setEndDate(startDate);
        setStartDate(dateStr);
      } else {
        setEndDate(dateStr);
      }
      return;
    }

    // First click (or fallback scenario)
    setStartDate(dateStr);
    setEndDate(null);
  }, [startDate, endDate]);

  const onDateHover = useCallback((dateStr) => {
    // We only preview range if start is picked but end isn't
    if (startDate && !endDate) {
      setHoverDate(dateStr);
    } else if (hoverDate !== null) {
      setHoverDate(null); // clean up preview
    }
  }, [startDate, endDate, hoverDate]);

  const getDateSelectionStatus = useCallback((dateStr) => {
    if (!startDate) return 'none';
    if (dateStr === startDate && !hoverDate && !endDate) return 'start';
    if (dateStr === startDate && endDate) return 'start';
    if (endDate && dateStr === endDate) return 'end';

    const current = new Date(dateStr).getTime();
    const start = new Date(startDate).getTime();

    // 1. Fully specified range check
    if (endDate) {
      const end = new Date(endDate).getTime();
      if (current > start && current < end) {
        return 'in-range';
      }
    } 
    // 2. Active logic for unselected end with hovering
    else if (hoverDate) {
      const hover = new Date(hoverDate).getTime();
      
      // We hovered backwards, meaning the original `startDate` is the right boundary, and `hoverDate` is the left boundary
      if (hover < start) {
         if (current === hover) return 'start'; // newly previewed start
         if (current === start) return 'end'; // existing selected start becomes end
      } else {
         if (current === start) return 'start'; 
         if (current === hover) return 'end'; // newly previewed end
      }

      // Check if visually in range 
      const min = Math.min(start, hover);
      const max = Math.max(start, hover);
      
      if (current > min && current < max) {
        return 'in-range';
      }
    }

    return 'none';
  }, [startDate, endDate, hoverDate]);

  return {
    startDate,
    endDate,
    hoverDate,
    onDateClick,
    onDateHover,
    getDateSelectionStatus,
    setStartDate, // expose in case user wants to manually reset
    setEndDate
  };
};
