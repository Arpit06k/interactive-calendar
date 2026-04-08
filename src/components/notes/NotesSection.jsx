import React, { useState, useEffect } from 'react';

const NotesSection = ({ currentDate, startDate, notes, saveNote }) => {
  const monthKey = `general_notes_${currentDate.getFullYear()}_${currentDate.getMonth()}`;
  const noteKey = startDate || monthKey;
  const headerText = startDate ? `Notes on ${startDate}` : 'Monthly Notes';

  const handleChange = (e) => {
    saveNote(noteKey, e.target.value); // Immediately persist into localStorage wrapper
  };

  return (
    <div className="w-full h-full flex flex-col min-h-[120px] bg-transparent relative z-10">
      
      <div className="pb-1">
         <h3 className="text-green-950 font-serif italic text-xs tracking-widest opacity-70 underline decoration-green-900/30 underline-offset-4">{headerText}</h3>
      </div>

      <div className="flex-1 w-full pt-3 h-full">
        <textarea
          value={notes[noteKey] || ''}
          onChange={handleChange}
          placeholder="Start writing..."
          spellCheck="false"
          className="w-full h-full bg-transparent resize-none outline-none border-none text-green-950 placeholder:text-green-950/30 font-serif leading-relaxed text-sm md:text-[15px]"
        ></textarea>
      </div>

    </div>
  );
};

export default NotesSection;
