// month is 0-indexed (0 = January, 11 = December)

export const getDaysInMonth = (year, month) => {
  // Passing 0 as day returns the last day of the current month
  // E.g. month + 1 is the next month, day 0 evaluates to last day of "month"
  return new Date(year, month + 1, 0).getDate();
};

export const getStartWeekday = (year, month) => {
  // Returns 0 (Sunday) to 6 (Saturday)
  return new Date(year, month, 1).getDay();
};

export const formatDate = (year, month, day) => {
  const pad = (n) => n.toString().padStart(2, '0');
  // Add 1 to month, since month is 0-indexed in JS Dates
  // but formatted string expects 1-12
  return `${year}-${pad(month + 1)}-${pad(day)}`;
};
