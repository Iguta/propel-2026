# Testing Guide

## Commands
From `propel-2026/codebase`:

- Run unit tests:
  ```bash
  npm test
  ```
- Build the production app:
  ```bash
  npm run build
  ```

## PRD Must-Have Coverage
- Task Management: `src/tests/tasks.test.tsx` (add, edit, search, toggle, delete)
- Goal Setting: `src/tests/goals.test.tsx` (create and remove goals)
- Calendar View: `src/tests/calendar.test.tsx` (zoom into a date with tasks)
- Progress Dashboards: `src/tests/dashboard.test.tsx` (renders time-based progress cards)
