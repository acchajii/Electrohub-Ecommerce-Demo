# ElectroHub — Electronics Store Demo

A responsive, premium-tech-inspired electronics storefront built with Next.js 14, React and TypeScript.

## Features
- Responsive light-theme storefront with premium dark-tech accents
- Product search and category filters
- Product detail modal
- Working cart with quantity controls and subtotal
- Demo checkout flow with required customer fields
- Order confirmation screen (no real payment is taken)
- Mobile navigation and polished micro-interactions

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Deploy to Render
1. Push this project to a GitHub repository.
2. In Render choose **New → Web Service** and connect the repository.
3. Runtime: **Node**.
4. Build command: `npm install && npm run build`
5. Start command: `npm start`
6. Deploy.

## Demo limitations
This is a front-end demonstration. Cart state is held in browser memory and resets on refresh. Checkout creates a local demo confirmation only; it does not process payments, store orders, send emails, or connect to inventory. Connect a secure backend and payment provider before accepting real orders. Product names, prices, ratings, discounts and imagery are sample content. Replace them with verified store information before launch.
