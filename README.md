# Wall Calendar

A beautiful, interactive React wall calendar with date range selection, notes, and dark mode.

## Features
- Wall calendar UI with monthly abstract artwork
- Two-click date range selection with hover preview
- Notes saved per date / date range via localStorage
- Today highlight + holiday markers (Indian public holidays)
- Dark mode toggle (persisted)
- Responsive: side-by-side on desktop, stacked on mobile
- Previous / Next month navigation + Today shortcut

## Project Structure

```
src/
  hooks/
    useCalendar.js       ← All state: range selection, notes, dark mode, localStorage
  components/
    MonthArtwork.jsx     ← Canvas-drawn abstract image per month
    CalendarGrid.jsx     ← 7-column calendar grid builder
    DayCell.jsx          ← Individual day cell (today / range / holiday / note dots)
    NotesPanel.jsx       ← Textarea + range label
  utils/
    constants.js         ← Month names, color palettes, holidays
    dateUtils.js         ← Pure date helpers (isSameDay, isInRange, etc.)
  App.jsx                ← Layout: aside + main
  index.css              ← Global CSS variables + dark mode tokens
```

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## How range selection works

1. Click a date → `rangeStart` is set, `selecting = true`
2. While `selecting`, hovering updates `effectiveEnd` for live preview
3. Click a second date → `rangeEnd` is set, `selecting = false`
4. Notes are keyed by the current selection (`rangeNoteKey`)
5. Everything persists via `localStorage`

## Customising holidays

Edit `src/utils/constants.js` → `HOLIDAYS` object.
Keys are `'YYYY-M-D'` (month is 1-indexed).
