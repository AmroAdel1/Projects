# FreshCart

A modern, SEO-friendly e-commerce storefront built with **Next.js (App Router)**, **React 19** and **Tailwind CSS v4**. Browse products, search with live filters, save items as a guest, check out with cash or card, and manage your account, all on top of the public [Route E-commerce API](https://ecommerce.routemisr.com).

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=fff)

[Live demo](https://fresh-cart-wom4-sigma.vercel.app/) · [Report a bug](#) · [Request a feature](#)

<!-- Add a screenshot or GIF of the storefront here -->

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Architecture notes](#architecture-notes)
- [Routes](#routes)
- [API integration](#api-integration)
- [Known limitations](#known-limitations)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Features

**Shopping**
- Home page with hero slider, category grid, promo banners, featured products and newsletter signup
- Product listing with pagination, plus category, subcategory and brand pages
- Product details: swipeable image gallery, quantity selector, ratings, reviews (add, edit, delete), similar products
- Loading skeletons and spinners on every data-driven route

**Search and filtering**
- Live search that starts after 3 characters, debounced
- Multi-select category and brand filters, price range and quick price presets, sorting, grid/list view
- Facet counts: filters only offer options that still return results, so you never reach a dead end
- Search text shown as a removable filter chip
- Every filter lives in the URL, so results are shareable and the back button works

**Cart and wishlist**
- Works **without an account**: guest items are kept in the browser and merged into your account when you sign in
- Hearts, cart state and navbar badges stay in sync across pages and tabs
- Free-shipping progress bar and live order totals

**Checkout and orders**
- Saved addresses or a new one, validated for Egyptian phone numbers
- Cash on delivery or online card payment through Stripe
- Order history with status badges and expandable order details
- Order tracking page

**Account**
- Email and password authentication (credentials), sign-in redirects back to where you came from
- Forgot-password flow with email code verification
- Profile settings, password change and address book

**Quality**
- Server Components by default, Client Components only where interaction is needed
- Per-page metadata, canonical URLs, `noindex` on private pages, JSON-LD for products, product lists and FAQs
- Accessible markup: labelled controls, ARIA states, keyboard support, reduced-motion friendly
- Responsive from phone to desktop

---

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Auth | Auth.js / next-auth v5 (credentials provider) |
| Forms | react-hook-form, zod |
| UI | FontAwesome, Swiper, motion, react-toastify |
| Payments | Stripe Checkout (hosted by the API) |
| Data | [Route E-commerce API](https://ecommerce.routemisr.com) |

---

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm, pnpm or yarn

### Installation

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd freshcart

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
# then fill in the values (see below)

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment variables

Create a `.env.local` file in the project root:

```env
# Secret used to sign and decrypt the session (generate with: openssl rand -base64 32)
AUTH_SECRET=

# Public URL of the site. Used for canonical URLs, structured data and the
# return address after Stripe payments.
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Never commit `.env.local`. For production, set the same variables in your hosting provider and use your real domain for `NEXT_PUBLIC_SITE_URL`.

### Remote images

Product, category and brand images are served from `ecommerce.routemisr.com`. Make sure `next.config` allows it:

```ts
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "ecommerce.routemisr.com" }],
  },
}
export default nextConfig
```

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the codebase |

---

## Project structure

```
├── app/                  # Routes (App Router): pages, layouts, loading states
├── actions/              # Server Actions: anything that writes data or needs the user's token
├── api/                  # Server-side fetchers for public data (cached with revalidate + tags)
├── components/
│   └── myComponents/     # UI grouped by feature (Home, Product, Search, Cart, Checkout, ...)
├── context/              # Client state providers (cart, wishlist)
├── data/                 # Static content (hero slides, promo banners, ...)
├── hooks/                # Reusable client hooks
├── lib/                  # Pure helpers: filters, search engine, pricing, order status
├── schemas/              # zod validation schemas
├── types/                # TypeScript types for API responses
├── auth.ts               # Auth.js configuration
└── proxy.ts              # Route protection and auth redirects
```

---

## Architecture notes

**Server first.** Pages are Server Components that fetch data with `fetch` caching (`revalidate` and `tags`). Client Components are limited to interactive pieces such as filters, galleries, forms and carts.

**Reads vs writes.** Public reads live in `api/*.api.ts`. Anything that needs the signed-in user's token, and every mutation, is a Server Action in `actions/*.actions.ts`. Actions validate their own input and check authentication themselves, because they are public endpoints.

**URL as the source of truth.** Search and filters are encoded in query parameters, parsed and whitelisted in `lib/searchFilters.ts`. Changing a filter navigates; the server re-renders; a keyed `Suspense` boundary shows the loading state.

**Search runs in Next.** The API's own filtering is limited (for example, no multi-brand filter), and the catalog is small. The server fetches the full catalog once, caches it for 5 minutes, then searches, filters, sorts and paginates it in `lib/searchEngine.ts`. This also gives accurate totals and facet counts.

**Guest-first cart and wishlist.** `CartContext` and `WishListContext` read from `localStorage` for visitors and from the API for signed-in users. On sign-in, guest items are merged into the account. Only checkout requires authentication.

**SEO.** Public pages export metadata and canonical URLs, and product pages emit `Product` JSON-LD. Private pages (cart, checkout, orders, profile, search results) are marked `noindex`.

---

## Routes

| Route | Description | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/products`, `/products/[id]` | Product listing and details | Public |
| `/categories`, `/categories/[id]` | Categories and their subcategories | Public |
| `/brands` | Brands | Public |
| `/search` | Live search with filters | Public |
| `/wishlist` | Wishlist (works as a guest) | Public |
| `/cart` | Cart (works as a guest) | Public |
| `/checkout` | Shipping address and payment | Signed in |
| `/orders` | Order history | Signed in |
| `/profile/addresses`, `/profile/settings` | Account management | Signed in |
| `/login`, `/register`, `/forget-password` | Authentication | Signed out |
| `/track-order` | Order tracking | Public (details need sign-in) |
| `/contact`, `/help`, `/shipping`, `/returns`, `/cookies` | Support and policy pages | Public |

---

## API integration

The app talks to the Route E-commerce API at `https://ecommerce.routemisr.com/api` (v1, and v2 for cart and orders). Authenticated requests send the user's token in a `token` header.

After an online payment, the API redirects Stripe back to `/allorders`, which this project forwards to `/orders`. A cancelled payment returns to `/cart`.

---

## Known limitations

- Promo codes and product comparison are not available yet (the buttons show an info message).
- The API has no "update address" endpoint, so editing an address saves the new one and removes the old one.
- The API exposes only paid and delivered flags, so order tracking shows Processing, On the way and Delivered.
- Search filters the cached catalog in memory, which is ideal for hundreds of products. For a much larger catalog, move filtering back to the backend.
- The API has no "get my profile" endpoint, so the phone number field in settings starts empty.

---

## Roadmap

- [ ] Promo codes
- [ ] Product comparison
- [ ] Reviews pagination and "most helpful" sorting
- [ ] Order cancellation
- [ ] Automated tests (unit and end-to-end)
- [ ] Localisation (Arabic and RTL)

---

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

Please run `npm run lint` and `npm run build` before opening a PR.

---

## License

Distributed under the MIT License. See `LICENSE` for details.

<!-- Replace with your own license if different. -->