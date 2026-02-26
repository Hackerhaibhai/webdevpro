# ZappoCart

Production-style multi-vendor hyperlocal marketplace scaffold built with Next.js App Router, Tailwind CSS, Supabase-ready data layer, Zustand state, and PWA basics.

## Features
- Customer storefront (home, categories, search, cart, checkout, orders, profile)
- Vendor dashboard (dashboard, products, orders, analytics, profile)
- Super admin dashboard (users, vendors, products, orders, analytics)
- Role-based route guarding with middleware + demo login
- API routes for vendors/products/orders
- Zustand cart + wishlist with multi-vendor grouping
- PWA setup (manifest + service worker + install prompt)
- Skeleton-ready card layout and empty states placeholders
- Dark-mode-ready Tailwind classes

## Quick start
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

Demo role switcher: `http://localhost:3000/login`
Preview hub: `http://localhost:3000/preview`

## Supabase schema (tables)
- users(id, name, email, role, address, phone)
- vendors(id, name, type, rating, approved, owner_id)
- products(id, vendor_id, name, price, image, category, stock, type)
- orders(id, user_id, status, total, address, created_at)
- order_items(id, order_id, product_id, qty, price, vendor_id)
- categories(id, name, icon)

Set env vars from `.env.example` to connect real Supabase.


## Database bootstrap
Run the SQL in `supabase/schema.sql` in your Supabase SQL editor to create required tables.

## Notes
Legacy Vite-era files still exist in repository history, but active app code is under `app/`, `components/layout`, `components/customer`, `components/shared`, `lib`, and `store`.
