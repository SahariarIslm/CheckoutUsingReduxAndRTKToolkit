# Checkout Using Redux and RTK Toolkit

This project is a React + Vite shopping cart demo built with Redux Toolkit. It includes a product listing page, a cart page, and a simple checkout summary experience.

## Features

- Product listing from a public API
- Add products to the cart
- Update item quantity
- Remove items from the cart
- Cart total and tax calculation
- Routing between Home and Cart pages

## Prerequisites

Make sure you have the following installed on your machine:

- Node.js 18 or higher
- npm 9 or higher

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/SahariarIslm/CartPageUsingJavaScriptReactReduxAndRTKToolkit.git
cd CheckoutUsingReduxAndRTKToolkit
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open the app in your browser

Visit:

```text
http://localhost:5173
```

If port 5173 is already in use, Vite will automatically suggest the next available port.

## Available Scripts

- `npm run dev` — starts the Vite development server
- `npm run build` — creates a production build
- `npm run preview` — previews the production build locally
- `npm run lint` — runs ESLint checks

## Project Structure

```text
src/
  components/
    common/
    pages/
  redux/
```

## Notes

- The app fetches product data from the DummyJSON API, so an internet connection is required for the initial product load.
- To stop the development server, press `Ctrl + C` in the terminal.
