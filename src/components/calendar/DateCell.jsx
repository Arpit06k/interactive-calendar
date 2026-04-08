import React, { useState } from 'react';

const DateCell = ({ dateObj, selectionStatus, hasNote, noteContent, saveNote, moveNote, onClick, onMouseEnter, holiday }) => {
  const { day, isCurrentMonth, date } = dateObj;
  const [isDragOver, setIsDragOver] = useState(false);

  // Added `group` for the advanced conditional hovering mechanic per requests
  let containerClasses = "group relative h-12 sm:h-14 md:h-16 w-full flex items-center justify-center cursor-pointer select-none transition-all bg-transparent focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-900/50";
  
  let textClasses = "z-10 w-full h-full flex items-center justify-center text-3xl md:text-4xl font-black drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]";
  let isSelectedText = false;

  // Selection states relying strictly on translucency and white stroke rings
  if (selectionStatus === 'start') {
    containerClasses += " ring-4 ring-white ring-inset bg-white/20 rounded-[1.5rem] shadow-lg z-20";
    textClasses += " text-white scale-110";
    isSelectedText = true;
  } else if (selectionStatus === 'end') {
    containerClasses += " ring-4 ring-white ring-inset bg-white/20 rounded-[1.5rem] shadow-lg z-20";
    textClasses += " text-white scale-110";
    isSelectedText = true;
  } else if (selectionStatus === 'in-range') {
    containerClasses += " bg-white/10 z-0";
    textClasses += " text-white scale-105";
    isSelectedText = true;
  }

  // Idle coloring processing
  if (!isSelectedText) {
    if (!isCurrentMonth) {
      containerClasses += " bg-transparent z-0";
      textClasses += " text-white/40"; 
    } else {
      textClasses += " text-white group-hover:scale-110 group-hover:text-white/90 transition-transform origin-center";
      containerClasses += " hover:bg-white/10 hover:backdrop-blur-[1px] hover:z-10";
    }
  }

  if (isDragOver) {
    containerClasses += " bg-white/20 ring-2 ring-white border-dashed";
  }

  let ariaLabel = `${day}, ${selectionStatus === 'start' ? 'Start date' : selectionStatus === 'end' ? 'End date' : 'Unselected'}`;
  if (holiday) {
    ariaLabel += `, ${holiday.name}`;
  }

  const handleNoteChange = (e) => {
    e.stopPropagation();
    saveNote(date, e.target.value);
  }

  return (
    <div 
      role="button"
      tabIndex={0}  
      aria-label={ariaLabel}
      className={containerClasses}
      onClick={() => onClick(date)}
      onMouseEnter={() => onMouseEnter(date)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (onClick) onClick(date);
        }
      }}
      onDragOver={(e) => { 
        e.preventDefault(); 
        e.dataTransfer.dropEffect = 'move'; 
      }}
      onDragEnter={() => setIsDragOver(true)}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragOver(false);
        const sourceDateKey = e.dataTransfer.getData('text/plain');
        if (sourceDateKey && sourceDateKey !== date) {
          moveNote(sourceDateKey, date);
        }
      }}
    >
      <div className={textClasses}>
        {day}
      </div>
      
      {/* 
         Physical Curled Sticky Note implementation.
         Remains dormant/invisible until a user slides over the `group` cell to investigate or type. 
      */}
      {(selectionStatus === 'start' || hasNote) && (
        <div 
          draggable={!!noteContent}
          onDragStart={(e) => { 
            e.dataTransfer.setData('text/plain', date); 
            e.dataTransfer.effectAllowed = 'move'; 
          }}
          className={`absolute -top-4 -right-4 md:-top-5 md:-right-6 w-24 h-24 bg-gradient-to-br from-yellow-100 to-yellow-300 rounded-tl-sm rounded-tr-md rounded-bl-md rounded-br-[2rem] shadow-[4px_6px_15px_rgba(0,0,0,0.4)] p-2 pt-3 flex flex-col justify-start rotate-3 hover:rotate-0 transition-all duration-300 origin-bottom-left scale-95 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:scale-100 z-50 ${noteContent ? 'cursor-grab active:cursor-grabbing' : 'cursor-text'}`}
          onClick={(e) => e.stopPropagation()} 
        >
           {/* Refined Scotch Tape Element applying physical blur metrics */}
           <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-4 bg-white/40 backdrop-blur-sm border border-white/20 shadow-sm -rotate-2 pointer-events-none"></div>
           
           <textarea
              className="bg-transparent border-none focus:ring-0 outline-none text-xs text-yellow-900 font-medium placeholder-yellow-700/60 resize-none w-full h-full font-serif"
              placeholder="Add label..."
              value={noteContent}
              onChange={handleNoteChange}
              spellCheck="false"
           ></textarea>
        </div>
      )}

      {hasNote && selectionStatus !== 'start' && (
        <div 
           className="absolute bottom-1 right-1/2 translate-x-1/2 w-1.5 h-1.5 md:w-2 md:h-2 rounded-full shadow-[0_0_8px_rgba(250,204,21,0.8)] bg-yellow-400 z-30 pointer-events-none"
        ></div>
      )}

      {holiday && (
        <div className="absolute bottom-1 right-1 group/holiday z-40 flex justify-center">
          {/* The Icon */}
          <span className="text-sm cursor-help opacity-80 group-hover/holiday:opacity-100 transition-opacity">
            {holiday.icon}
          </span>
          
          {/* The Pretty Tooltip */}
          <div className="absolute bottom-full mb-1 w-max max-w-[120px] bg-gray-900 text-white text-[10px] font-bold tracking-wider py-1 px-2 rounded shadow-xl opacity-0 invisible group-hover/holiday:opacity-100 group-hover/holiday:visible transition-all duration-200 pointer-events-none transform translate-y-1 group-hover/holiday:translate-y-0 text-center">
            {holiday.name}
            {/* Little downward pointing triangle for the tooltip bubble */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateCell;
