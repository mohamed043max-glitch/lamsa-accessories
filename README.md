# لمسة · Lamsa Accessories

**Live:** https://lamsa-accessories.vercel.app

متجر إكسسوارات عربي (RTL) مبني بـ **Next.js 16 + TypeScript**، كصفحة واحدة قوية
وصفحة منتج لكل قطعة. الموقع بالكامل ثابت (static export) ويُنشر على أي استضافة مجانية.

An Arabic RTL accessories storefront built with Next.js (App Router) and TypeScript.
Fully typed product data, a working cart, category filters, search and per-product pages.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static export) |
| Language | TypeScript, `strict` + `noUncheckedIndexedAccess` |
| State | `useReducer` + Context, persisted to `localStorage` |
| Styling | Hand-written CSS (custom properties, no UI kit) |
| Data | Typed local catalogue in `lib/products.ts` |

## Structure

```
app/
  layout.tsx            RTL shell, fonts, cart provider
  page.tsx              hero + shop (server components)
  product/[slug]/       statically generated product pages
  not-found.tsx
components/
  CartProvider.tsx      cart context: reducer, persistence, totals
  CartDrawer.tsx        slide-in cart, quantity control, demo checkout
  Header.tsx            sticky header with live cart count
  Hero.tsx              scroll-reactive opening section
  Shop.tsx              search, category filter, sorting
  ProductCard.tsx       typed card with quick add
  AddToCart.tsx         quantity + add on the product page
lib/
  types.ts              Product, CartLine, CartAction, SortKey
  products.ts           catalogue + pure filtering helpers
  cart.ts               reducer, totals, storage guards
  format.ts             Arabic price formatting
```

## TypeScript notes

- Every component declares typed props; there is no `any` in the codebase.
- `CartAction` is a discriminated union, so the reducer is exhaustively checked.
- `noUncheckedIndexedAccess` is on, so array lookups are narrowed before use.
- `filterProducts` and `uniqueBy` are pure functions over `readonly` data.
- Cart reads from `localStorage` are validated with a type guard (`isCartLine`)
  before anything is trusted.

## Commands

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static export into ./out
npm run typecheck # tsc --noEmit
```

## Notes

- The checkout button is a demo flow; it records the order in the UI and states
  that no real order was sent.
- Product photography is generated for the demo catalogue.
