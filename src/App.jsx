import React from 'react';
import { useCalendar } from './hooks/useCalendar';
import MonthArtwork from './components/MonthArtwork';
import CalendarGrid from './components/CalendarGrid';
import NotesPanel from './components/NotesPanel';
import { MONTHS, QUOTES } from './utils/constants';
import styles from './App.module.css';

export default function App() {
  const {
    today, currentYear, currentMonth,
    rangeStart, rangeEnd, effectiveEnd,
    selecting,
    currentNote,
    darkMode,
    goToPrevMonth, goToNextMonth, goToToday,
    onDayClick, onDayHover, clearSelection,
    setNote, dayHasNote,
    setDarkMode,
  } = useCalendar();

  const hint = !rangeStart
    ? 'Click a date to start selecting a range'
    : selecting
      ? 'Now hover and click an end date'
      : 'Range selected — click any date to restart';

  return (
    <div className={styles.root}>
      <div className={styles.wrap}>

        {/* ── Left column: image + notes ── */}
        <aside className={styles.aside}>
          <MonthArtwork month={currentMonth} />

          <div className={styles.imageLabel}>
            <h2 className={styles.monthTitle}>
              {MONTHS[currentMonth]} {currentYear}
            </h2>
            <p className={styles.monthQuote}>{QUOTES[currentMonth]}</p>
          </div>

          <NotesPanel
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            currentNote={currentNote}
            setNote={setNote}
            clearSelection={clearSelection}
          />
        </aside>

        {/* ── Right column: calendar ── */}
        <main className={styles.main}>
          {/* Header bar */}
          <div className={styles.header}>
            <button className={styles.navBtn} onClick={goToPrevMonth} aria-label="Previous month">←</button>
            <div className={styles.navCenter}>
              <h2 className={styles.navTitle}>{MONTHS[currentMonth]} {currentYear}</h2>
              <button className={styles.todayBtn} onClick={goToToday}>Today</button>
            </div>
            <button className={styles.navBtn} onClick={goToNextMonth} aria-label="Next month">→</button>
            <button
              className={styles.darkBtn}
              onClick={() => setDarkMode(d => !d)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀' : '☾'}
            </button>
          </div>

          {/* Grid */}
          <CalendarGrid
            year={currentYear}
            month={currentMonth}
            today={today}
            rangeStart={rangeStart}
            effectiveEnd={effectiveEnd}
            onDayClick={onDayClick}
            onDayHover={onDayHover}
            dayHasNote={dayHasNote}
          />

          {/* Hint */}
          <p className={styles.hint}>{hint}</p>

          {/* Legend */}
          <div className={styles.legend}>
            <LegendItem shape="circle" color="var(--text-primary)" label="Today" />
            <LegendItem shape="circle" color="var(--accent)" label="Start / End" />
            <LegendItem shape="bar" label="In range" />
            <LegendItem shape="dot" color="var(--accent-mid)" label="Has note" />
            <LegendItem shape="dot" color="var(--accent)" label="Holiday" />
          </div>
        </main>
      </div>
    </div>
  );
}

function LegendItem({ shape, color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}>
      {shape === 'circle' && (
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
      )}
      {shape === 'dot' && (
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
      )}
      {shape === 'bar' && (
        <div style={{ width: 20, height: 10, background: 'var(--range-bg)', borderRadius: 3, border: '1px solid var(--accent-mid)' }} />
      )}
      {label}
    </div>
  );
}
