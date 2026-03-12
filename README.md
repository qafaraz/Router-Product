# Router Product

A modern single-page React application built with Vite, React Router, Tailwind CSS, and Axios.  
The app presents a small company-style website with static pages and a product catalog fetched from a public API.

## Features

- Client-side routing with nested layout structure
- Shared `Navbar` and `Footer` across main pages
- Product listing page powered by external API data
- Dynamic product details page (`/product/:id`)
- Dedicated 404 page for unknown routes
- Tailwind CSS styling for responsive UI

## Tech Stack

- React 19
- Vite 7
- React Router 7 (`react-router` + `react-router-dom`)
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Axios
- ESLint 9

## Pages and Routes

- `/` → Home
- `/services` → Services
- `/about` → About
- `/contact` → Contact
- `/product` → Product list
- `/product/:id` → Product details
- `*` → Not Found (404)

## Project Structure

```text
src/
  components/
    navbar/
    footer/
  layout/
    homeLayout/
    notFound.jsx
  pages/
    home/
    services/
    about/
    contact/
    product/
  router/
    router.jsx
  App.jsx
  main.jsx
  index.css
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Linting

Run ESLint with:

```bash
npm run lint
```

## Data Source

Products are fetched from:

- `https://68ee8aa1df2025af78040cde.mockapi.io/product`
- `https://68ee8aa1df2025af78040cde.mockapi.io/product/:id`

## Deployment Note

`vercel.json` includes a rewrite rule so all routes resolve to `/`, which is required for client-side routing in production deployments.

