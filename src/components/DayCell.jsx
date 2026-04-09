import React from 'react';
import styles from './DayCell.module.css';
import { dateOnly, isInRange, isSameDay, normalizeRange } from '../utils/dateUtils';

export default function DayCell({
  year, month, day,
  isToday, isOtherMonth,
  rangeStart, effectiveEnd,
  holiday, hasNote,
  onClick, onMouseEnter,
}) {
  if (!day) return <div className={styles.empty} />;

  const date = new Date(year, month, day);
  const start = rangeStart ? dateOnly(rangeStart) : null;
  const end   = effectiveEnd ? dateOnly(effectiveEnd) : null;

  const isStart = start && isSameDay(date, start);
  const isEnd   = end   && isSameDay(date, end);
  const isIn    = start && end && isInRange(date, start, end) && !isStart && !isEnd;

  // Edge rounding
  let rangeClass = '';
  if (isStart && isEnd)  rangeClass = styles.rangeSingle;
  else if (isStart)      rangeClass = styles.rangeStart;
  else if (isEnd)        rangeClass = styles.rangeEnd;
  else if (isIn)         rangeClass = styles.inRange;

  const classNames = [
    styles.cell,
    isToday     ? styles.today      : '',
    isOtherMonth? styles.otherMonth : '',
    rangeClass,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classNames}
      onClick={() => onClick(year, month, day)}
      onMouseEnter={() => onMouseEnter(year, month, day)}
      title={holiday || ''}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(year, month, day)}
      aria-label={`${day}${holiday ? ', ' + holiday : ''}`}
    >
      <span className={styles.num}>{day}</span>
      {holiday  && <span className={styles.holidayDot} title={holiday} />}
      {hasNote  && !holiday && <span className={styles.noteDot} />}
    </div>
  );
}
