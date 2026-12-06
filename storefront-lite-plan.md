# Storefront Lite — Next.js Performance-First E-commerce Project

A small, fast, well-architected storefront built to showcase rendering strategies, performance tuning and production-grade engineering practices.

**Goal:** A deployed app with a 95+ Lighthouse score, tests, CI and a README that explains architecture decisions.

---

## Scope

- 30–50 products across 4–5 categories (seeded data, not a full Shopify clone)
- Focus on **speed, caching strategy and clean architecture**, not feature count

### Pages
| Page | Rendering strategy |
|---|---|
| Home | Static shell + streamed "trending" section (PPR / Cache Components) |
| Category listing | Server-rendered, filters/sort in URL search params, paginated |
| Product detail | Static generation + on-demand revalidation (`revalidateTag`) |
| Cart | Client state, optimistic updates, cookie persistence |
| Checkout | Stripe test mode via Server Actions |

### Highlight features
- **Geo-pricing** — `proxy.ts` (formerly `middleware.ts`) detects country → INR / AED / SGD
- **Image optimization** — `next/image`, blur placeholders, correct `sizes`
- **Font optimization** — `next/font`, zero layout shift
- **Search** — debounced, `useDeferredValue`, Suspense streaming
- **On-demand revalidation** — admin route calling `revalidateTag('product-<id>')`

---

## Tech Stack

- Next.js (latest, App Router) + TypeScript
- Tailwind CSS or own MUI-based component library
- Postgres on Neon (separate branches for local dev and production) + Drizzle ORM
- Stripe (test mode)
- Vercel hosting + Vercel Analytics (real Web Vitals)
- Jest + React Testing Library, Playwright (e2e)
- GitHub Actions CI + Lighthouse CI

---

## Database (Neon)

Neon is used for both local development and production. No Docker and no local Postgres install. The Next.js app runs directly on your machine with Node.

### One project, separate branches

| Neon branch | Used by | Env var location |
|---|---|---|
| `main` | Production (Vercel) | Vercel project env vars |
| `dev` | Local development | Local `.env` (never committed) |

Keeping the branches separate means local migrations, seeding and experiments never touch production data. Create `dev` as a branch of `main` in the Neon console. You can reset it from `main` at any time.

### Connection string (local `.env`)

```
DATABASE_URL=postgresql://<user>:<password>@<host>-pooler.<region>.aws.neon.tech/<db>?sslmode=require
```

- Commit a `.env.example` with the variable name and no secrets.
- Use the **pooled** connection string for the app. Use the **direct** (non-pooled) one for migrations (`drizzle-kit`).
- Use a Neon-compatible Drizzle driver: `drizzle-orm/neon-http` for one-shot queries, or `drizzle-orm/neon-serverless` (WebSocket) where a transaction is needed, such as decrementing inventory in the Stripe webhook.

### Trade-offs of using Neon locally
- Local development needs an internet connection.
- The first query after the database has been idle can take a second or so while compute wakes up. This is worth remembering when reading Lighthouse or timing numbers from `localhost`.
- The free tier has compute-hour limits, so keep the `dev` branch's autosuspend enabled.

### Optional later
The Neon Vercel integration can create a database branch per preview deployment, which suits the Playwright job against preview deploys (T51).

---

## Folder Structure

```
app/
  (shop)/
    page.tsx                  # home (PPR)
    category/[slug]/page.tsx
    product/[id]/page.tsx     # SSG + revalidateTag
    cart/page.tsx
  api/revalidate/route.ts
  checkout/actions.ts         # server actions
components/
lib/
  db/                         # schema, queries, seed
  pricing.ts                  # currency conversion
proxy.ts                      # geo detection
tests/
  unit/
  e2e/
.env.example                  # variable names only, no secrets
```

---

## Task Breakdown (Small Targets)

Each target is sized for roughly 1–3 hours. Tick them off as you go.

### Week 1 — Foundation & Catalog

**Day 1: Project setup**
- [x] T1. Create Next.js app with TypeScript, ESLint, App Router
- [x] T2. Add Prettier + import sorting, commit initial setup
- [x] T3. Set up Tailwind (or wire in your component library)
- [x] T4. Create GitHub repo, push, connect to Vercel, confirm first deploy (https://storefront-two-brown-86.vercel.app/)

**Day 2: Database**
- [ ] T5. Create a Neon project with `main` (production) and `dev` (local) branches; add `DATABASE_URL` to local `.env` (dev) and on Vercel (main); commit `.env.example`
- [x] T6. Install Drizzle, define schema: `products`, `categories`, `inventory`
- [x] T7. Run first migration on the `dev` branch, then on `main` (production)
- [x] T8. Write seed script with 30–50 products (name, price in INR, images, category, stock), seed both branches

**Day 3: Layout & Home**
- [ ] T9. Build root layout: header, footer, nav, `next/font` setup
- [ ] T10. Build static home hero + featured categories
- [ ] T11. Add "trending" section as an async component wrapped in Suspense (streamed)
- [ ] T12. Add loading skeletons

**Day 4: Category page**
- [ ] T13. Create `category/[slug]` page with `generateStaticParams`
- [ ] T14. Product grid component with `next/image` + blur placeholders
- [ ] T15. Sort (price / newest) via URL search params
- [ ] T16. Filters (price range, in-stock) via search params
- [ ] T17. Pagination

**Day 5: Product page**
- [ ] T18. Create `product/[id]` page with `generateStaticParams`
- [ ] T19. Image gallery with correct `sizes` attribute
- [ ] T20. Tag data fetches with `product-<id>` for revalidation
- [ ] T21. `generateMetadata` for SEO + Open Graph image
- [ ] T22. Custom `not-found.tsx` for invalid products

### Week 2 — Interactivity & Commerce

**Day 6: Cart**
- [ ] T23. Cart state (context or Zustand) with add / remove / update qty
- [ ] T24. Persist cart in a cookie (readable on server for header badge)
- [ ] T25. Optimistic "Add to cart" with `useOptimistic`
- [ ] T26. Cart page with totals

**Day 7: Geo-pricing**
- [ ] T27. Create `proxy.ts` that reads country header and sets a `currency` cookie
- [ ] T28. `lib/pricing.ts` — conversion + `Intl.NumberFormat` formatting for INR/AED/SGD
- [ ] T29. Render prices server-side in the correct currency (no client flicker)
- [ ] T30. Manual currency switcher in header (overrides cookie)

**Day 8: Search**
- [ ] T31. Search input in header, query in URL
- [ ] T32. Server-side search query (ILIKE or Postgres full-text)
- [ ] T33. Debounce + `useDeferredValue` for smooth typing
- [ ] T34. Stream results with Suspense + skeleton

**Day 9: Checkout**
- [ ] T35. Stripe account in test mode, add keys
- [ ] T36. Server Action to create Stripe Checkout Session from cart
- [ ] T37. Success + cancel pages
- [ ] T38. Stripe webhook route to decrement inventory

**Day 10: On-demand revalidation**
- [ ] T39. `api/revalidate` route protected by a secret token
- [ ] T40. Call `revalidateTag` after price/stock update
- [ ] T41. Simple admin form (or script) to change a price and trigger revalidation
- [ ] T42. Verify product page updates without a full rebuild

### Week 3 — Quality, Performance & Polish

**Day 11: Unit tests**
- [ ] T43. Set up Jest + React Testing Library
- [ ] T44. Tests for `pricing.ts` (conversion + formatting)
- [ ] T45. Tests for cart logic (add / remove / qty / totals)
- [ ] T46. Component tests for ProductCard and CartItem

**Day 12: E2E tests**
- [ ] T47. Set up Playwright
- [ ] T48. E2E: browse category → open product → add to cart
- [ ] T49. E2E: checkout redirect to Stripe test page

**Day 13: CI**
- [ ] T50. GitHub Actions: lint + typecheck + unit tests on PR
- [ ] T51. Add Playwright job against preview deploy
- [ ] T52. Add Lighthouse CI with performance budgets (fail build below threshold)

**Day 14: Performance tuning**
- [ ] T53. Run Lighthouse on home, category, product — record **baseline** scores
- [ ] T54. Fix LCP issues (priority images, preload)
- [ ] T55. Fix CLS issues (image dimensions, font fallback)
- [ ] T56. Check bundle size with `@next/bundle-analyzer`, trim client JS
- [ ] T57. Record **after** scores

**Day 15: Accessibility & polish**
- [ ] T58. Keyboard navigation + visible focus states
- [ ] T59. axe / Lighthouse accessibility pass (aim 95+)
- [ ] T60. Empty states, error boundaries (`error.tsx`), loading states

**Day 16: README & launch**
- [ ] T61. README: overview, live demo link, screenshots / GIF, local setup steps
- [ ] T62. "Architecture Decisions" section (why PPR, why tags, why proxy for geo)
- [ ] T63. Before/after performance table with real numbers
- [ ] T64. Pin repo on GitHub, add to LinkedIn + resume

---

## README "Architecture Decisions" Prompts

Answer these in the README — they double as interview talking points:
1. Why PPR for home instead of full SSR?
2. Why tag-based revalidation over time-based ISR for products?
3. Why handle geo-pricing at the edge instead of on the client?
4. How is the cart kept in sync between server and client?
5. What would change at 10,000 products?

---

## Resume Bullets (fill in real measured numbers)

- Built a Next.js storefront scoring **__+ on Lighthouse** with **LCP under __s**, using Partial Prerendering, static generation and on-demand revalidation
- Implemented edge geo-pricing across **3 currencies (INR / AED / SGD)** with zero client-side flicker
- Set up CI with Playwright e2e tests and Lighthouse budgets that block performance regressions

---

## Progress Tracker

| Week | Targets | Done |
|---|---|---|
| Week 1 — Foundation & Catalog | T1–T22 | 7 / 22 |
| Week 2 — Interactivity & Commerce | T23–T42 | 0 / 20 |
| Week 3 — Quality & Polish | T43–T64 | 0 / 22 |
| **Total** | | **7 / 64** |
