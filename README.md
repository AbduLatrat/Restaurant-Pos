# Ember & Oak POS

A local-first React + TypeScript restaurant POS web system.

## Live GitHub Pages site

- Main application: [https://abdulatrat.github.io/Restaurant-Pos/](https://abdulatrat.github.io/Restaurant-Pos/)
- Admin Dashboard: [https://abdulatrat.github.io/Restaurant-Pos/?screen=admin](https://abdulatrat.github.io/Restaurant-Pos/?screen=admin)
- Cashier / POS: [https://abdulatrat.github.io/Restaurant-Pos/?screen=cashier](https://abdulatrat.github.io/Restaurant-Pos/?screen=cashier)
- Kitchen Display: [https://abdulatrat.github.io/Restaurant-Pos/?screen=kds](https://abdulatrat.github.io/Restaurant-Pos/?screen=kds)
- Waiter Ordering: [https://abdulatrat.github.io/Restaurant-Pos/?screen=waiter](https://abdulatrat.github.io/Restaurant-Pos/?screen=waiter)
- Hotel Reception Desk: [https://abdulatrat.github.io/Restaurant-Pos/?screen=reception](https://abdulatrat.github.io/Restaurant-Pos/?screen=reception)
- Housekeeping & Maintenance: [https://abdulatrat.github.io/Restaurant-Pos/?screen=operations](https://abdulatrat.github.io/Restaurant-Pos/?screen=operations)

GitHub Pages is built and deployed automatically when changes are pushed to the `main` branch. Allow the GitHub Actions deployment to finish before opening the updated site.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown by Vite (normally `http://localhost:5173`).

Dedicated screens:

- Admin Dashboard: `http://localhost:5173/?screen=admin`
- Cashier / POS: `http://localhost:5173/?screen=cashier`
- Kitchen Display: `http://localhost:5173/?screen=kds`
- Waiter Ordering: `http://localhost:5173/?screen=waiter`
- Hotel Reception Desk: `http://localhost:5173/?screen=reception`
- Housekeeping & Maintenance: `http://localhost:5173/?screen=operations`

The Owner/Admin navigation includes **Rooms** for room inventory, occupancy, guest check-in logs, and hotel revenue. Hotel Operations has Housekeeping and Maintenance tabs. Hotel checkout receipts use the company name and logo configured in Settings and can be printed or saved as a named, one-page PDF. The Reception Desk does not provide an Admin link.

Hotel room charges, guest folios, reservations, and staff activity use the same local-first, cross-tab-synchronized storage as restaurant orders. Restaurant orders can be settled directly to an occupied guest room from the payment modal.

All screens synchronize through browser storage and `BroadcastChannel` notifications.

## Build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. The project can be hosted by any static web server or GitHub Pages.

State is stored locally in `localStorage`. Use Reports to create a JSON backup or import an existing backup. Clearing site data resets demo data.