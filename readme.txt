EMBER & OAK POS - Electron Windows Application
==============================================

THREE-SCREEN SETUP

Launching the app opens three BrowserWindows in the Electron process:

- Cashier: display 0 (cashier/default POS view)
- Kitchen (KDS): display 1, or display 0 if a second monitor is not available
- Waiter: display 2, or display 0 if a third monitor is not available

When display 1 or display 2 is not available, its window still opens and can be moved or resized on display 0. The app reads the currently connected Windows displays and places each window in the center of its selected display.

ORDER FLOW AND REAL-TIME SYNC

1. The waiter creates an order on the Waiter window and sends it to the kitchen.
2. The Kitchen/KDS window receives the order immediately and moves it from New to Preparing to Ready.
3. The cashier can see the current order and checkout when the customer is ready.
4. Paying or voiding an order updates its status, and the related table is updated/cleared for payment.

All windows share browser origin storage in Electron. The app writes state to localStorage and also exchanges updates through a BroadcastChannel named ember-oak-pos-sync. The storage event listener provides an additional fallback. This provides immediate in-app updates without reloading: placed orders, preparing/ready/served/paid/void statuses, tables, inventory, menu, staff, and settings are synchronized across the three windows.

DEVELOPMENT

Install dependencies:
  npm install

Start Vite and Electron development mode:
  npm run electron:dev

This starts Vite on http://localhost:5173, waits until it is available, and opens all three Electron windows. You can also run the browser-only app with:
  npm run dev

Dedicated browser URLs:
  Cashier: http://localhost:5173/
  Kitchen: http://localhost:5173/?screen=kds
  Waiter:  http://localhost:5173/?screen=waiter

BUILD THE WINDOWS INSTALLER

Run:
  npm run electron:build

The script builds the Vite application and packages it with electron-builder for Windows 64-bit NSIS. The installer is written to:
  release/

Look for the generated Setup .exe file in that folder.

If needed, the normal Vite production build can be run separately:
  npm run build

LOCAL SYNC LIMITATIONS

localStorage and BroadcastChannel synchronize only between windows running under the same Electron app/profile on the same Windows PC. They do not synchronize separate PCs or devices. Clearing the app site data or uninstalling with data removal may remove local state.

To move to separate devices or multiple PCs, replace local-first browser storage with a shared backend: for example, a REST/WebSocket server plus SQLite/PostgreSQL, authenticated devices, and a central order database. Every order update would then be sent to the server and each device would subscribe to real-time updates. Use the Reports area to export a JSON backup or import existing local data.
