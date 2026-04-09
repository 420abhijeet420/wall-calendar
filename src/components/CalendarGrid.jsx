import React from 'react';
import DayCell from './DayCell';
import { WEEKDAYS } from '../utils/constants';
import { getDaysInMonth, getFirstDayOfMonth, isSameDay, getHoliday, dateOnly } from '../utils/dateUtils';
import styles from './CalendarGrid.module.css';

export default function CalendarGrid({
  year, month, today,
  rangeStart, effectiveEnd,
  onDayClick, onDayHover, dayHasNote,
}) {
  const daysInMonth  = getDaysInMonth(year, month);
  const firstWeekDay = getFirstDayOfMonth(year, month);
  const prevMonthDays = getDaysInMonth(year, month - 1 < 0 ? 11 : month - 1);

  const cells = [];

  // Prev month padding
  for (let i = 0; i < firstWeekDay; i++) {
    const d = prevMonthDays - firstWeekDay + 1 + i;
    const pm = month === 0 ? 11 : month - 1;
    const py = month === 0 ? year - 1 : year;
    cells.push(
      <DayCell
        key={`prev-${d}`}
        year={py} month={pm} day={d}
        isOtherMonth
        rangeStart={rangeStart}
        effectiveEnd={effectiveEnd}
        holiday={getHoliday(py, pm, d)}
        hasNote={dayHasNote(py, pm, d)}
        onClick={onDayClick}
        onMouseEnter={onDayHover}
      />
    );
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = isSameDay(today, new Date(year, month, d));
    cells.push(
      <DayCell
        key={`cur-${d}`}
        year={year} month={month} day={d}
        isToday={isToday}
        rangeStart={rangeStart}
        effectiveEnd={effectiveEnd}
        holiday={getHoliday(year, month, d)}
        hasNote={dayHasNote(year, month, d)}
        onClick={onDayClick}
        onMouseEnter={onDayHover}
      />
    );
  }

  // Next month padding
  const totalCells = firstWeekDay + daysInMonth;
  const remaining  = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  const nm = month === 11 ? 0 : month + 1;
  const ny = month === 11 ? year + 1 : year;
  for (let d = 1; d <= remaining; d++) {
    cells.push(
      <DayCell
        key={`next-${d}`}
        year={ny} month={nm} day={d}
        isOtherMonth
        rangeStart={rangeStart}
        effectiveEnd={effectiveEnd}
        holiday={getHoliday(ny, nm, d)}
        hasNote={dayHasNote(ny, nm, d)}
        onClick={onDayClick}
        onMouseEnter={onDayHover}
      />
    );
  }

  return (
    <div>
      <div className={styles.weekdays}>
        {WEEKDAYS.map(w => <div key={w} className={styles.wd}>{w}</div>)}
      </div>
      <div className={styles.grid}>
        {cells}
      </div>
    </div>
  );
}
