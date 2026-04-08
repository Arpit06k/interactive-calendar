import React, { useRef, useEffect } from 'react';
import DateCell from './DateCell';

export const HOLIDAYS = {
  '01-14': { name: 'Uttarayan', icon: '🪁' },
  '01-26': { name: 'Republic Day', icon: '🇮🇳' },
  '02-15': { name: 'Maha Shivaratri', icon: '🔱' },
  '03-04': { name: 'Holi', icon: '🎨' },
  '03-19': { name: 'Cheti Chand', icon: '🌙' },
  '03-21': { name: 'Id-Ul-Fitr', icon: '🕌' },
  '03-26': { name: 'Ram Navami', icon: '🏹' },
  '03-31': { name: 'Mahavir Jayanti', icon: '🕊️' },
  '04-03': { name: 'Good Friday', icon: '✝️' },
  '04-14': { name: 'Ambedkar Jayanti', icon: '📘' },
  '05-01': { name: 'Gujarat Day', icon: '🦁' },
  '05-27': { name: 'Bakri Id', icon: '🕌' },
  '06-26': { name: 'Muharram', icon: '🕌' },
  '07-16': { name: 'Rath Yatra', icon: '🛕' },
  '08-15': { name: 'Independence Day', icon: '🇮🇳' },
  '08-26': { name: 'Eid-e-Milad', icon: '🕌' },
  '08-28': { name: 'Raksha Bandhan', icon: '🪢' },
  '09-04': { name: 'Janmashtami', icon: '🏺' },
  '10-02': { name: 'Gandhi Jayanti', icon: '👓' },
  '10-20': { name: 'Dussehra', icon: '🏹' },
  '10-31': { name: 'Patel Jayanti', icon: '🇮🇳' },
  '11-08': { name: 'Diwali', icon: '🪔' },
  '11-10': { name: 'Gujarati New Year', icon: '✨' },
  '11-11': { name: 'Bhai Bij', icon: '🤝' },
  '11-24': { name: 'Guru Nanak Jayanti', icon: 'ੴ' },
  '12-25': { name: 'Christmas', icon: '🎄' }
};

// We pull all image dependencies explicitly here per instruction
import img1 from '../../assets/images/1.jpg';
import img2 from '../../assets/images/2.jpg';
import img3 from '../../assets/images/3.jpg';
import img4 from '../../assets/images/4.jpg';
import img5 from '../../assets/images/5.jpg';
import img6 from '../../assets/images/6.jpg';
import img7 from '../../assets/images/7.jpg';
import img8 from '../../assets/images/8.jpg';
import img9 from '../../assets/images/9.jpg';
import img10 from '../../assets/images/10.jpg';
import img11 from '../../assets/images/11.jpg';
import img12 from '../../assets/images/12.jpg';

const monthGridImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12];

const CalendarGrid = ({
  calendarGrid,
  getDateSelectionStatus,
  onDateClick,
  onDateHover,
  notes,
  saveNote,
  moveNote,
  clearSelection,
  currentMonth
}) => {
  const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']; 
  
  const gridRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (gridRef.current && !gridRef.current.contains(event.target)) {
        if (clearSelection) clearSelection();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearSelection]);
  
  // Safely fallback to image 1 if for some reason currentMonth hasn't rendered correctly yet
  const currentMonthImage = monthGridImages[currentMonth] || img1;

  // Focus-managed Keyboard navigation strategy
  const handleGridKeyDown = (e) => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    if (!gridRef.current) return;
    
    const focusableCells = Array.from(gridRef.current.querySelectorAll("[role='button']"));
    const currentIndex = focusableCells.findIndex(cell => cell === document.activeElement);
    
    if (currentIndex === -1) return; 

    let nextIndex = currentIndex;
    if (e.key === 'ArrowRight') nextIndex++;
    if (e.key === 'ArrowLeft') nextIndex--;
    if (e.key === 'ArrowDown') nextIndex += 7;
    if (e.key === 'ArrowUp') nextIndex -= 7;

    if (nextIndex >= 0 && nextIndex < focusableCells.length) {
      e.preventDefault();
      focusableCells[nextIndex].focus();
    }
  };

  return (
    <div 
       className="w-full h-full rounded-xl overflow-visible bg-cover bg-center bg-no-repeat relative transition-all duration-500 ease-in-out"
       style={{ backgroundImage: `url(${currentMonthImage})` }} 
       ref={gridRef}
       onKeyDown={handleGridKeyDown}
    >
      <div className="w-full h-full flex flex-col z-10 relative bg-black/10">
        
        {/* Header Row: Transparent background, white bold tracking-widest */}
        <div className="grid grid-cols-7 pt-4 pb-2">
          {weekdays.map((day) => (
            <div 
              key={day} 
              className="text-center py-2 text-xs md:text-sm font-bold text-white tracking-widest drop-shadow-md"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Date Cells grid area */}
        <div className="grid grid-cols-7 flex-1 pb-4 gap-y-1">
          {calendarGrid.map((dateObj) => {
            const selectionStatus = getDateSelectionStatus(dateObj.date);
            const hasNote = !!notes[dateObj.date];
            const monthDay = dateObj.date.slice(5);

            return (
              <DateCell
                key={dateObj.date}
                dateObj={dateObj}
                selectionStatus={selectionStatus}
                hasNote={hasNote}
                noteContent={notes[dateObj.date] || ''}
                saveNote={saveNote}
                moveNote={moveNote}
                onClick={onDateClick}
                onMouseEnter={onDateHover}
                holiday={HOLIDAYS[monthDay]}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarGrid;
