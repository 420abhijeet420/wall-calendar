import { useState, useCallback, useEffect } from 'react';
import { dateOnly, normalizeRange, rangeNoteKey, isSameDay } from '../utils/dateUtils';

const STORAGE_KEY_NOTES  = 'wall_cal_notes';
const STORAGE_KEY_RANGE  = 'wall_cal_range';
const STORAGE_KEY_THEME  = 'wall_cal_theme';

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function useCalendar() {
  const today = new Date();

  const [currentYear,  setCurrentYear]  = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());

  // Range selection state
  const [rangeStart,   setRangeStart]   = useState(() => {
    const saved = loadFromStorage(STORAGE_KEY_RANGE, null);
    return saved?.start ? new Date(saved.start) : null;
  });
  const [rangeEnd,     setRangeEnd]     = useState(() => {
    const saved = loadFromStorage(STORAGE_KEY_RANGE, null);
    return saved?.end ? new Date(saved.end) : null;
  });
  const [hoverDate,    setHoverDate]    = useState(null);
  const [selecting,    setSelecting]    = useState(false); // true = waiting for end date

  // Notes: key → string
  const [notes, setNotes] = useState(() => loadFromStorage(STORAGE_KEY_NOTES, {}));

  // Dark mode
  const [darkMode, setDarkMode] = useState(() => loadFromStorage(STORAGE_KEY_THEME, false));

  // Persist
  useEffect(() => { saveToStorage(STORAGE_KEY_NOTES, notes); }, [notes]);
  useEffect(() => {
    saveToStorage(STORAGE_KEY_RANGE, {
      start: rangeStart ? rangeStart.toISOString() : null,
      end:   rangeEnd   ? rangeEnd.toISOString()   : null,
    });
  }, [rangeStart, rangeEnd]);
  useEffect(() => {
    saveToStorage(STORAGE_KEY_THEME, darkMode);
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Navigation
  const goToPrevMonth = useCallback(() => {
    setCurrentMonth(m => { if (m === 0) { setCurrentYear(y => y - 1); return 11; } return m - 1; });
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth(m => { if (m === 11) { setCurrentYear(y => y + 1); return 0; } return m + 1; });
  }, []);

  const goToToday = useCallback(() => {
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
  }, []); // eslint-disable-line

  // Day click — two-click range selection
  const onDayClick = useCallback((year, month, day) => {
    const clicked = new Date(year, month, day);

    if (!selecting || !rangeStart) {
      // First click: set start
      setRangeStart(clicked);
      setRangeEnd(null);
      setSelecting(true);
    } else {
      // Second click: set end
      const { start, end } = normalizeRange(rangeStart, clicked);
      setRangeStart(start);
      setRangeEnd(end);
      setSelecting(false);
      setHoverDate(null);
    }
  }, [selecting, rangeStart]);

  const onDayHover = useCallback((year, month, day) => {
    if (selecting && rangeStart) {
      setHoverDate(new Date(year, month, day));
    }
  }, [selecting, rangeStart]);

  const clearSelection = useCallback(() => {
    setRangeStart(null);
    setRangeEnd(null);
    setHoverDate(null);
    setSelecting(false);
  }, []);

  // Current note key based on selection
  const currentNoteKey = rangeNoteKey(rangeStart, rangeEnd);

  const setNote = useCallback((value) => {
    setNotes(prev => ({ ...prev, [currentNoteKey]: value }));
  }, [currentNoteKey]);

  const currentNote = notes[currentNoteKey] || '';

  // Does a day have any note?
  const dayHasNote = useCallback((year, month, day) => {
    const singleKey = `note_${year}_${month}_${day}`;
    if (notes[singleKey]) return true;
    // Check if it falls inside any range note key
    return Object.keys(notes).some(k => notes[k] && k.includes(`_${year}_${month}_${day}`));
  }, [notes]);

  // Effective end for range highlight (includes hover preview)
  const effectiveEnd = selecting ? (hoverDate || rangeStart) : rangeEnd;

  return {
    today,
    currentYear, currentMonth,
    rangeStart, rangeEnd, effectiveEnd,
    selecting, hoverDate,
    notes, currentNote, currentNoteKey,
    darkMode,
    goToPrevMonth, goToNextMonth, goToToday,
    onDayClick, onDayHover, clearSelection,
    setNote, dayHasNote,
    setDarkMode,
  };
}
