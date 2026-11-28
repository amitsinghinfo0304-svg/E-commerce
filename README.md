# ShopEase - React E-Commerce App

A front-end e-commerce app built with **React.js**. It shows products from a public dummy API, with search, category filter, cart and a login / sign up / logout flow.

## Features

- Sign up, log in and log out (protected routes: only logged-in users can see products and cart)
- Product listing from the [DummyJSON](https://dummyjson.com) REST API
- Search with **debouncing** (API is called only after the user stops typing)
- Filter by category
- Add to cart, **increment / decrement** quantity, remove item, clear cart
- Cart total and item count in the navbar
- Cart saved per user in `localStorage` (survives refresh)
- Loading, error and empty states
- Responsive layout (mobile friendly)

## Tech Stack

React 18, React Router v6, Context API, Hooks (`useState`, `useEffect`, custom `useDebounce`), Fetch API, Vite, plain CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Login details

- **Demo user (DummyJSON):** username `emilys`, password `emilyspass`
- Or create your own account from the **Sign up** page.

> Note: Sign up is a demo. Accounts are stored in the browser's `localStorage`, not on a server, and passwords are not encrypted. A real app needs a backend for this.

## Project structure

```
src/
  api.js                  API calls (products, categories, login)
  context/AuthContext     login, signup, logout
  context/CartContext     cart state and actions
  hooks/useDebounce.js    debounce hook
  components/             Navbar, ProductCard, ProtectedRoute
  pages/                  Products, Cart, Login, Signup
```

## Build

```bash
npm run build
```

## Deploy (free)

Push to GitHub, then import the repo in **Vercel** or **Netlify**. Build command: `npm run build`, output folder: `dist`. Add the live link to your resume.
