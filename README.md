# Alwan Zitoun — restaurant site (portfolio demo)

A single-page restaurant site in Arabic (RTL): menu with categories, a cart that survives a refresh,
delivery / pickup / dine-in modes, and an order that is assembled and previewed on the page.
No framework, no build step, no backend, no dependencies.

## Demo, not a shop

- This is a portfolio sample, not the restaurant's official site, and it says so at the top of the page.
- Prices, menu text and food photos are illustrative.
- Submitting the order shows the exact message a real deployment would send. Nothing is transmitted,
  and there is no link to any phone number.
- Restaurant name, address and hours come from public listings.

## Structure

- `index.html` — markup, cart drawer, order preview
- `styles.css` — layout, RTL, responsive, motion
- `app.js` — menu data, cart (localStorage), totals, delivery rule, order preview
