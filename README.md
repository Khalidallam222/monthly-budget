# Monthly Budget

A one-page budget app that works in a browser and as an Android app. Nobody's data is built in:
each person sets their own currency, budget groups and amounts, and everything stays on their device.

- **Records**: money spent, money received, loans given and paid back, money moved, balance corrections.
  Change or delete any record; see every record month by month.
- **Monthly budget**: a usual amount per group. Each month's split can be changed (lower one group to
  raise another; the difference shows as money not given yet, or as borrowing from next month).
  Spending above a month's budget comes off the next month, split the usual way. Unspent money is
  not carried forward.
- **Optimize budget**: keeps daily needs for the days left, tops monthly needs up to their amount,
  gives what is left to groups that can wait, and borrows from next month only what needs can't get.
- **Months**: a chart and a table of each month against its budget. Tap a month on the chart to see
  what was spent, how far over or under the budget it went and why the budget was what it was, group
  by group. Tap a number in the table to see that group in that month: its budget, the categories and
  the records behind it.
- **English or Egyptian Arabic**: the button in the header switches the language (Arabic reads right
  to left). The choice is kept on the device, not in backups; group and category names are the user's own.
- **Backups**: one JSON file holds every record, every month's budget and the settings, plus a
  readable per-month summary. In the Android app a copy is saved after every change in
  `Documents/MonthlyBudget/` (`budget-auto.json` plus one `budget-YYYY-MM.json` per month); it
  survives uninstalling the app. On a computer (Chrome/Edge) it can keep saving to a chosen file.
  Records can also be exported as CSV.

## Files
- `index.html`: the whole app (no build step). `manifest.webmanifest`, `sw.js`, icons: install as a web app.
- `native/`: the Android wrapper (Capacitor). See `native/README.md`.
- `.github/workflows/android.yml`: builds the signed APK on every push to `main`.

## Backup file format (`format: 1`)
```json
{ "app": "monthly-budget", "format": 1, "savedAt": "ISO time",
  "data": {
    "settings": { "name": "", "currency": "EGP", "start": "YYYY-MM", "opening": 0,
                  "groups": [{ "key": "food", "name": "Food", "limit": 2500, "kind": "daily|monthly|flex", "cats": ["Food & drinks"] }] },
    "records": [{ "id": "", "date": "YYYY-MM-DD", "kind": "spent|income|lent|repaid|moved|adjust_in|adjust_out",
                  "amount": 100, "category": "Food & drinks", "note": "", "source": "", "created": "" }],
    "budgets": { "YYYY-MM": { "food": 2400 } } },
  "summary": { "months": [ ... ] } }
```
`summary` is written for people reading the file and is ignored when a backup is opened.
