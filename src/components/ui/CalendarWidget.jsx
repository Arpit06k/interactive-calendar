import React, { useState, useEffect } from 'react';
import CalendarGrid from '../calendar/CalendarGrid';
import NotesSection from '../notes/NotesSection';
import { useCalendarLogic } from '../../hooks/useCalendarLogic';
import { useDateSelection } from '../../hooks/useDateSelection';
import { useNotesData } from '../../hooks/useNotesData';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FastAverageColor } from 'fast-average-color';
import { useSwipeable } from 'react-swipeable';

const fac = new FastAverageColor();

// Pull arch images
import arch1 from '../../assets/images/13.jpeg';
import arch2 from '../../assets/images/14.jpeg';
import arch3 from '../../assets/images/15.jpeg';
import arch4 from '../../assets/images/16.jpeg';
import arch5 from '../../assets/images/17.jpeg';
import arch6 from '../../assets/images/18.jpeg';
import arch7 from '../../assets/images/19.jpeg';
import arch8 from '../../assets/images/20.jpeg';
import arch9 from '../../assets/images/21.jpeg';
import arch10 from '../../assets/images/22.jpeg';
import arch11 from '../../assets/images/23.jpeg';
import arch12 from '../../assets/images/24.jpeg';

const archImages = [arch1, arch2, arch3, arch4, arch5, arch6, arch7, arch8, arch9, arch10, arch11, arch12];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const CalendarWidget = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 1)); // Default starts on April 2026
  const [direction, setDirection] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'month', 'year', or null

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const currentY = new Date().getFullYear();
  const YEARS = Array.from({ length: 21 }, (_, i) => currentY - 10 + i);

  const handleNextMonth = () => {
    setDirection(1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: handleNextMonth,
    onSwipedRight: handlePrevMonth,
    delta: 20,
    trackTouch: true,
    trackMouse: true
  });

  const { calendarGrid } = useCalendarLogic(currentYear, currentMonth);
  const { startDate, onDateClick, onDateHover, getDateSelectionStatus, setStartDate, setEndDate } = useDateSelection();
  const { notes, saveNote, moveNote } = useNotesData();

  const clearSelection = () => {
    setStartDate(null);
    setEndDate(null);
  };

  const leftArchImage = archImages[currentMonth] || arch1;
  const monthName = MONTH_NAMES[currentMonth];
  const monthNumber = (currentMonth + 1).toString().padStart(2, '0');

  const [themeColor, setThemeColor] = useState('#f4a13e');

  useEffect(() => {
    fac.getColorAsync(leftArchImage)
      .then(color => {
        // Inject slight transparency allowing paper feeling or use raw
        setThemeColor(color.rgba); 
      })
      .catch(e => console.log(e));
  }, [leftArchImage]);

  return (
    <div {...swipeHandlers} className="max-w-6xl w-full mx-auto bg-[#e6e5e0] shadow-2xl rounded-2xl md:rounded-[2rem] overflow-hidden min-h-[600px] grid grid-cols-1 md:grid-cols-[45%_55%] gap-2 md:gap-6 p-4 md:p-8 relative touch-pan-y">
      <AnimatePresence>
        {activeDropdown && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 backdrop-blur-sm bg-black/5" 
            onClick={() => setActiveDropdown(null)}
          ></motion.div>
        )}
      </AnimatePresence>
      
      {/* Left Column: Image Area */}
      <div className="rounded-t-[120px] md:rounded-t-[150px] rounded-b-2xl border-[10px] border-white shadow-lg overflow-hidden relative w-full h-[350px] md:h-full bg-white">
         <AnimatePresence mode="wait">
           <motion.img
              key={currentDate.toISOString()}
              src={leftArchImage}
              alt={monthName}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full object-cover"
           />
         </AnimatePresence>
      </div>

      {/* Right Column: Split into Top header banner & Bottom Calendar */}
      <div className="flex flex-col w-full h-full gap-8 md:gap-12 mt-4 md:mt-2 px-2 md:px-0">
        
        {/* Top-Right Header (Warm background block serving both Texts AND Notes) */}
        {/* Note the explicit rounded-br styling mentioned in the prompt */}
        <div 
          className="w-full rounded-xl md:rounded-bl-xl md:rounded-br-[5rem] md:rounded-tr-xl md:rounded-tl-sm shadow-md p-6 relative flex flex-col md:flex-row items-stretch min-h-[160px] gap-6 transition-colors duration-700 ease-in-out"
          style={{ backgroundColor: themeColor }}
        >
          
          {/* Left Block inside Header: Month & Year Typography */}
          <div className="flex flex-col items-start justify-center text-green-950 font-serif flex-1 -mt-2 md:-mt-6 pl-2">
             <div className="text-[5rem] md:text-[7rem] leading-none tracking-tighter opacity-90 -mb-2 font-medium">
                {monthNumber}
             </div>
             <div className={`relative inline-block w-full transition-all duration-300 ${activeDropdown === 'month' ? 'z-50' : 'z-30'}`}>
               <div onClick={() => setActiveDropdown(activeDropdown === 'month' ? null : 'month')} className="text-3xl md:text-5xl font-serif text-green-950 leading-none z-10 w-full mb-1 cursor-pointer hover:opacity-70 flex items-center gap-2"> 
                 {monthName} 
                 <span className={`text-[15px] md:text-[20px] transition-transform duration-300 opacity-60 ${activeDropdown === 'month' ? 'rotate-180' : ''}`}>▼</span> 
               </div>
               <AnimatePresence>
                 {activeDropdown === 'month' && (
                   <motion.div 
                     initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                     className="absolute top-full left-0 z-50 mt-2 w-48 bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-2xl p-2 max-h-[300px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                   >
                     {MONTH_NAMES.map((month, index) => (
                       <div 
                         key={month}
                         onClick={() => {
                           setDirection(index > currentDate.getMonth() ? 1 : -1);
                           setCurrentDate(new Date(currentDate.getFullYear(), index, 1));
                           setActiveDropdown(null);
                         }}
                         className={`p-2 text-sm font-bold rounded-xl cursor-pointer transition-colors ${currentDate.getMonth() === index ? 'bg-green-900 text-white' : 'text-green-950 hover:bg-white/40'}`}
                       >
                         {month}
                       </div>
                     ))}
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>

             <div className={`relative inline-block w-max transition-all duration-300 ${activeDropdown === 'year' ? 'z-50' : 'z-30'}`}>
               <div onClick={() => setActiveDropdown(activeDropdown === 'year' ? null : 'year')} className="text-4xl md:text-6xl font-serif leading-none tracking-widest text-[#f4a13e] z-0 cursor-pointer hover:opacity-70 flex items-center gap-2" style={{ WebkitTextStroke: '1px #052e16' }}> 
                 {currentYear} 
                 <span className={`text-[15px] md:text-[20px] transition-transform duration-300 opacity-60 ${activeDropdown === 'year' ? 'rotate-180' : ''}`}>▼</span> 
               </div>
               <AnimatePresence>
                 {activeDropdown === 'year' && (
                   <motion.div 
                     initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                     className="absolute top-full left-0 z-50 mt-2 w-32 bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-2xl p-2 max-h-[300px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
                   >
                     {YEARS.map((year) => (
                       <div 
                         key={year}
                         onClick={() => {
                           setDirection(year > currentDate.getFullYear() ? 1 : -1);
                           setCurrentDate(new Date(year, currentDate.getMonth(), 1));
                           setActiveDropdown(null);
                         }}
                         className={`p-2 text-sm font-bold rounded-xl cursor-pointer transition-colors text-center ${currentDate.getFullYear() === year ? 'bg-green-900 text-white' : 'text-green-950 hover:bg-white/40'}`}
                       >
                         {year}
                       </div>
                     ))}
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>

          {/* Right Block inside Header: Transparent Notes Section */}
          <div className="flex-1 right-0 top-0 h-full">
            <NotesSection 
              currentDate={currentDate}
              startDate={startDate}
              notes={notes}
              saveNote={saveNote}
            />
          </div>

          {/* Nav Controls appended to this block */}
          <div className="absolute top-2 right-2 md:top-4 md:right-4 flex items-center space-x-1 z-30 pointer-events-auto">
             <button onClick={handlePrevMonth} className="cursor-pointer hover:opacity-70 transition-opacity p-1.5 md:p-2 rounded-full text-green-950 focus:outline-none">
               <ChevronLeft size={24}/>
             </button>
             <button 
               onClick={() => { setDirection(new Date() > currentDate ? 1 : -1); setCurrentDate(new Date()); }} 
               className="text-sm font-bold tracking-widest uppercase text-green-950 opacity-70 hover:opacity-100 transition-opacity mx-2 focus:outline-none"
             >
               Today
             </button>
             <button onClick={handleNextMonth} className="cursor-pointer hover:opacity-70 transition-opacity p-1.5 md:p-2 rounded-full text-green-950 focus:outline-none">
               <ChevronRight size={24}/>
             </button>
          </div>

        </div>

        {/* Bottom Right: Clean Calendar Grid Container */}
        <div className="w-full flex-1 relative z-10 px-2 md:px-0">
           <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentDate.toISOString()}
                custom={direction}
                initial={(dir) => ({ opacity: 0, x: dir > 0 ? 50 : -50 })}
                animate={{ opacity: 1, x: 0 }}
                exit={(dir) => ({ opacity: 0, x: dir > 0 ? -50 : 50 })}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full h-full min-w-full"
              >
                <CalendarGrid 
                   calendarGrid={calendarGrid}
                   getDateSelectionStatus={getDateSelectionStatus}
                   onDateClick={onDateClick}
                   onDateHover={onDateHover}
                   notes={notes}
                   saveNote={saveNote}
                   moveNote={moveNote}
                   clearSelection={clearSelection}
                   currentMonth={currentMonth}
                />
              </motion.div>
            </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default CalendarWidget;
