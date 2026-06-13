# Paradise Nursery 🌿

A React + Redux e-commerce shopping application for houseplants.

## Project Overview

Paradise Nursery is a front-end shopping application that allows users to browse a curated collection of houseplants, add them to a shopping cart, and manage their cart before checkout.

## Features

- **Landing Page**: Beautiful background image with company name, description, and Get Started button
- **Product Listing Page**: 18 unique houseplants organized into 3 categories (Air Purifiers, Tropical Beauties, Succulents & Cacti)
- **Shopping Cart Page**: Full cart management with quantity controls, item removal, and order totals
- **Redux State Management**: Cart state managed globally with `@reduxjs/toolkit`
- **React Router**: Multi-page navigation between Home, Plants, and Cart

## Tech Stack

- React 18 + Vite
- Redux Toolkit + React-Redux
- React Router DOM
- CSS Custom Properties

## Live Demo

[View on GitHub Pages](https://YOUR_USERNAME.github.io/e-plantShopping/)

## Getting Started

```bash
npm install
npm run dev
```

## File Structure

```
src/
├── App.jsx              # Landing page & routing
├── App.css              # Global styles & design tokens
├── components/
│   ├── AboutUs.jsx      # Company quote component
│   ├── Navbar.jsx       # Navigation with cart badge
│   ├── ProductList.jsx  # Product listing page
│   └── CartItem.jsx     # Shopping cart page
└── store/
    ├── store.js         # Redux store configuration
    └── CartSlice.jsx    # Cart state slice
```
