# Alwan Zitoun — restaurant site (demo)

A single-page restaurant site in Arabic (RTL): menu with categories, a cart that survives a refresh,
delivery / pickup / dine-in modes, and an order that is sent straight to the restaurant's WhatsApp
with the full order text. No backend, no build step, no dependencies.

## What is real and what is not

- Restaurant facts (name, address, phone, hours, cuisine) come from public listings.
- Prices, the menu text and the food photos are illustrative, for the demo only.
- The order button opens WhatsApp with a pre-filled message; nothing is charged online.

## Structure

- `index.html` — markup and the cart drawer
- `styles.css` — layout, RTL, responsive
- `app.js` — menu data, cart (localStorage), totals, delivery rule, WhatsApp order
