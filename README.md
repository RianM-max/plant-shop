# Verdant Vibes — React + Redux Shop

A simple plant shop built with React, Redux Toolkit, and React Router.

## Run locally
```bash
npm install
# Verdant Vibes — React + Redux Shop

A small demo e-commerce front-end for houseplants built with React, React Router and Redux Toolkit.

## Public repository

Add your GitHub repo URL here once you create a public repo for grading:

https://github.com/<your-username>/<repo-name>

## Quick start (Windows PowerShell)

Open a PowerShell in the project folder and run:

```powershell
npm install
npm run dev
```

Then open the app at http://localhost:5173/plant-shop/ (Vite prints the exact local URL).

To build a production bundle:

```powershell
npm run build
npm run preview
```

## What I implemented (features)

- Landing page with a background image, company name and short paragraph and a "Get Started" button that links to the product listing.
- Product listing page with six unique plants (grouped into three categories). Each product shows a thumbnail, name and price.
- Add to Cart button on each product that:
   - Increments the shopping cart icon count when selected.
   - Disables after adding the item (button shows "Added").
   - Adds the correct product to the Redux-backed shopping cart.
- Header displayed on all pages with navigation and a cart icon that shows the total number of items in the cart.
- Shopping cart page shows:
   - Total number of plants in cart and the total cost.
   - Each plant type with thumbnail, name and unit price.
   - Increase (+) and decrease (−) buttons to adjust quantities and update totals.
   - Delete button to remove an item.
   - Checkout button (shows "Coming Soon") and a Continue Shopping link back to products.