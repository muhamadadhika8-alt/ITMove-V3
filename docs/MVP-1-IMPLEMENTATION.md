# MVP 1 — Smart Core

## Implemented
1. Smart Reminder 2.0
   - Reminder interval: 15, 30, 45, 60, 90, 120 minutes.
   - Snooze: 5, 10, 15, 20 minutes.
   - Absolute `nextAt` deadline model retained.
   - Existing quiet-hour and native notification bridge behavior retained.
2. Custom Daily Goal
   - Daily target is configurable from 1 to 20 completed activities.
   - Existing saved targets (3, 5, 8) are migrated without data loss.
3. Exercise Search
   - Search includes exercise name, duration, and instruction steps.
   - Search does not change or delete custom exercises.
4. Dark Mode
   - System, Light, and Dark modes.
   - Theme preference is stored in the existing local state.
5. Basic Dashboard Analytics
   - Completed sessions, active minutes, and active days in the last seven days.

## Data compatibility
- Keep `STORE_KEY = 'itmove_mvp_v1'`.
- Existing history records are not rewritten by this feature release.
- Existing custom exercise records and IndexedDB media keys remain unchanged.
- New state fields: `snoozeMinutes` and `theme`; defaults are applied when absent.

## Manual validation
- Test all reminder interval options and snooze options.
- Verify quiet hours still postpone the next reminder.
- Set daily goal to 1 and 20 and complete sessions to confirm progress percentage.
- Search by exercise name and a word from its instructions.
- Switch System / Light / Dark, reload, and verify preference persists.
- Confirm 7-day analytics update after a successful session.
- Confirm old history and custom exercise media remain present.
