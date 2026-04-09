import { HOLIDAYS } from './constants';

/** Strip time, return date-only Date */
export function dateOnly(d) {
  if (!d) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Normalize range so start <= end */
export function normalizeRange(start, end) {
  if (!start || !end) return { start, end };
  const s = dateOnly(start), e = dateOnly(end);
  return s <= e ? { start: s, end: e } : { start: e, end: s };
}

/** Check if a date is within [start, end] inclusive */
export function isInRange(date, start, end) {
  if (!start) return false;
  const d = dateOnly(date);
  const { start: s, end: e } = normalizeRange(start, end || start);
  return d >= s && d <= e;
}

/** Check if date is same day as another */
export function isSameDay(a, b) {
  if (!a || !b) return false;
  return dateOnly(a).getTime() === dateOnly(b).getTime();
}

/** Get days in a month */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/** Get day-of-week for the 1st of a month (0=Sun) */
export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

/** localStorage key for notes */
export function noteKey(year, month, day) {
  return `note_${year}_${month}_${day}`;
}

/** localStorage key for a range */
export function rangeNoteKey(start, end) {
  if (!start) return 'note_global';
  if (!end || isSameDay(start, end)) return noteKey(start.getFullYear(), start.getMonth(), start.getDate());
  const { start: s, end: e } = normalizeRange(start, end);
  return `note_range_${s.getFullYear()}_${s.getMonth()}_${s.getDate()}_to_${e.getFullYear()}_${e.getMonth()}_${e.getDate()}`;
}

/** Check if a given date is a holiday */
export function getHoliday(year, month, day) {
  return HOLIDAYS[`${year}-${month + 1}-${day}`] || null;
}

/** Format a date nicely */
export function formatDate(d, months) {
  if (!d) return '';
  return `${d.getDate()} ${months[d.getMonth()]}`;
}
