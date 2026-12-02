# Vaigai Snacks - React Frontend

    npm install
    npm run dev

Prices and items: `src/services/mockData.js` (all prices are per 1 kg).
Shop name, phone, address: `src/constants/site.js`. WhatsApp orders go to the number in `.env` (`VITE_WHATSAPP_NUMBER`).

Photos: drop JPGs into `public/images/` (hero-1..3.jpg, banner.jpg, products/<slug>.jpg, categories/<slug>.jpg).
Missing photos show a gold gradient placeholder automatically.

## Backend + Admin panel

Two modes, chosen by `VITE_API_URL` in `.env` (restart `npm run dev` after changing it):

- **Empty / not set** → the shop uses the built-in mock data (`mockData.js`) and orders go straight to WhatsApp. The admin panel is disabled.
- **`VITE_API_URL=http://localhost:8080/api`** → products, categories and reviews come from the Spring Boot backend, and checkout saves the order in the database first (the customer gets an order number and can also send it on WhatsApp).

Admin panel: open **`/admin`** (for example http://localhost:5173/admin) and sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from the backend `.env`.
It has: Dashboard (totals, revenue, 7-day chart), Products (add / edit / hide / delete, photo upload), Categories, Banners (home slider + promo strip, with photo upload), Orders (search, filter, status updates, WhatsApp the customer), Customers and Reviews.
The admin link is not shown on the public site. The login token is kept in the browser tab only and is cleared when the tab closes.

Uploaded product photos are stored by the backend and shown through the API address, so they work without copying files into `public/images`.
