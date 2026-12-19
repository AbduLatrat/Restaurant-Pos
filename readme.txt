EMBER & OAK - RESTAURANT & HOTEL MANAGEMENT SYSTEM
===================================================

ADMIN DASHBOARD AND FIVE OPERATION SCREENS

LIVE GITHUB PAGES LINKS
Main application: https://abdulatrat.github.io/Restaurant-Pos/
Admin Dashboard: https://abdulatrat.github.io/Restaurant-Pos/?screen=admin
Cashier / POS: https://abdulatrat.github.io/Restaurant-Pos/?screen=cashier
Kitchen Display: https://abdulatrat.github.io/Restaurant-Pos/?screen=kds
Waiter Ordering: https://abdulatrat.github.io/Restaurant-Pos/?screen=waiter
Hotel Reception Desk: https://abdulatrat.github.io/Restaurant-Pos/?screen=reception
Housekeeping & Maintenance: https://abdulatrat.github.io/Restaurant-Pos/?screen=operations

GitHub Pages is automatically rebuilt when changes are pushed to the main branch. Wait for the GitHub Actions deployment to finish before checking the updated site.

The system provides an Admin Dashboard and five dedicated operation screens. Housekeeping and Maintenance share the Hotel Operations screen and can be switched using its tabs. Open these links after starting the development server:

- Admin Dashboard: http://localhost:5173/?screen=admin
- Cashier / POS: http://localhost:5173/?screen=cashier
- Kitchen Display (KDS): http://localhost:5173/?screen=kds
- Waiter Ordering: http://localhost:5173/?screen=waiter
- Hotel Reception Desk: http://localhost:5173/?screen=reception
- Housekeeping & Maintenance: http://localhost:5173/?screen=operations

The Owner/Admin dashboard also includes a Rooms section for room inventory, occupancy, reservations, guest check-ins, folios, hotel staff activity, and hotel revenue. Hotel Operations has separate Housekeeping and Maintenance tabs. The reception screen does not include an Admin navigation link.

Hotel checkout receipts use the company name and logo configured in Settings. Reception can print a receipt or save a one-page PDF named for the guest and room.

Restaurant orders may be charged to an occupied guest room from the payment modal. Room charges appear in that guest's folio for payment at reception or checkout.

ORDER FLOW AND SHARED LOCAL STATE

1. The waiter creates an order and sends it to the kitchen.
2. Kitchen staff update its status through New, Preparing, Ready, and Served.
3. The cashier can collect payment or charge the order to an occupied hotel room.
4. Reception staff manage check-ins, reservations, folio payments, room transfers, and checkout.
5. Checkout marks the room as needing cleaning; housekeeping can move it through Cleaning to Available.

POS, hotel rooms, stays, folios, and staff activity use localStorage and BroadcastChannel to synchronize browser tabs on the same device and browser profile. This is local-first persistence, not a remote database: separate devices do not synchronize automatically. Use Reports to export/import JSON backups. For multi-device operation, connect a shared authenticated backend and database.

DEVELOPMENT

Install dependencies:
  npm install

Start the Vite development server:
  npm run dev

Open the URL Vite prints (normally http://localhost:5173). Build and preview the production app with:
  npm run build
  npm run preview

The production website is generated in dist/ and can be served by a static web server. Clearing browser site data removes local demo state.
