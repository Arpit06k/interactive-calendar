import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'interactive_calendar_notes';

export const useNotesData = () => {
  const [notes, setNotes] = useState({});

  // 1. On Mount, load existing notes from localStorage
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        setNotes(JSON.parse(savedData));
      } else {
        setNotes({ general_month_notes: '' });
      }
    } catch (e) {
      console.warn("Failed to parse existing calendar notes:", e);
      setNotes({ general_month_notes: '' });
    }
  }, []);

  // 2. Provide function to save or update specific note fields
  const saveNote = useCallback((key, content) => {
    setNotes(prevNotes => {
      const updatedNotes = {
        ...prevNotes,
        [key]: content
      };
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
      } catch(e) {
         console.warn("Could not save to local storage", e);
      }
      
      return updatedNotes;
    });
  }, []);

  // 3. Helper to conveniently get a note safely
  const getNote = useCallback((key) => {
    return notes[key] || '';
  }, [notes]);

  // 4. Engine providing drag-and-drop structural shifts
  const moveNote = useCallback((sourceKey, targetKey) => {
    setNotes(prevNotes => {
      if (!prevNotes[sourceKey]) return prevNotes;
      const updatedNotes = {
        ...prevNotes,
        [targetKey]: prevNotes[sourceKey]
      };
      delete updatedNotes[sourceKey];
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedNotes));
      } catch(e) {
         console.warn("Could not save to local storage", e);
      }
      
      return updatedNotes;
    });
  }, []);

  return {
    notes,
    saveNote,
    getNote,
    moveNote
  };
};
