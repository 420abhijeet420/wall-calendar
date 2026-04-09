import React from 'react';
import { MONTHS } from '../utils/constants';
import { formatDate, isSameDay } from '../utils/dateUtils';
import styles from './NotesPanel.module.css';

export default function NotesPanel({ rangeStart, rangeEnd, currentNote, setNote, clearSelection }) {
  let label = 'No dates selected — global note';
  if (rangeStart && rangeEnd && !isSameDay(rangeStart, rangeEnd)) {
    label = `${formatDate(rangeStart, MONTHS)} – ${formatDate(rangeEnd, MONTHS)}`;
  } else if (rangeStart) {
    label = formatDate(rangeStart, MONTHS);
  }

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.labelTag}>Notes</span>
        <span className={styles.dateLabel}>{label}</span>
      </div>
      <textarea
        rows={5}
        value={currentNote}
        onChange={e => setNote(e.target.value)}
        placeholder={rangeStart ? 'Write your note for this date...' : 'Write a general note for this month...'}
      />
      <div className={styles.footer}>
        <button className={styles.clearBtn} onClick={clearSelection}>
          Clear selection
        </button>
        <span className={styles.saved}>{currentNote ? '● Saved' : ''}</span>
      </div>
    </div>
  );
}
