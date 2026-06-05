# E-Commerce App

React + TypeScript e-commerce app using Platzi Fake Store API.

## Setup

```bash
npm install
npm start
```

Runs on `http://localhost:3000`.

## E2E Tests

```bash
npx playwright install chromium
npm run test:e2e
```

## Stack

- React 19 (CRA + TypeScript)
- React Router v7
- Context API (cart state)
- Axios (API calls)
- Playwright (E2E tests)

## Structure

```
src/
├── types.ts
├── services/
│   └── apiService.ts
├── hooks/
│   ├── useProducts.ts
│   ├── useProduct.ts
│   └── useCategories.ts
├── context/
│   └── CartContext.tsx
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── ProductCard/
│   ├── CategoryFilter/
│   ├── CartItem/
│   └── Loader/
├── pages/
│   ├── Home.tsx
│   ├── ProductDetail.tsx
│   └── Cart.tsx
└── App.tsx
```

## Notes

- Platzi API only takes one categoryId per request so multi-category filter fires parallel calls and deduplicates results
- Sort is client-side since the API doesn't support it
- Filters/sort stay in URL query params so they survive refresh and back navigation
- Cart is stored in localStorage
- Product images from API sometimes have bad URLs so they're cleaned before rendering
