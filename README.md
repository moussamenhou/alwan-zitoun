# Alwan Zitoun — restaurant site (portfolio demo)

A single-page restaurant site in Arabic (RTL): menu with categories, a cart that survives a refresh,
delivery / pickup / dine-in modes, and an order that is assembled and previewed on the page.
No framework, no build step, no backend, no dependencies.

## Demo, not a shop

- This is a portfolio sample, not the restaurant's official site, and it says so at the top of the page.
- The menu is a sample. Every price is blank on purpose and is filled in from the restaurant's own
  list once they agree to the site, so no price, delivery fee or total is shown anywhere, including
  the cart and the order preview.
- The photos are illustrative (Wikimedia Commons), not the restaurant's own photographs.
- Submitting the order shows the exact message a real deployment would send. Nothing is transmitted,
  and there is no link to any phone number.
- Restaurant name, address and hours come from public listings. The opening time reads "every day
  until midnight" because the listings disagree on the exact hour.

## Structure

- `index.html` — markup, cart drawer, order preview
- `styles.css` — layout, RTL, responsive, motion
- `app.js` — menu data, cart (localStorage), totals, delivery rule, order preview
