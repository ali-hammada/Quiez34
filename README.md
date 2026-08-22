# E-Shop Angular Project

A modern e-commerce web application built with Angular 19, featuring a responsive design and comprehensive shopping functionality.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Routes](#available-routes)
- [Services](#services)
- [Components](#components)

## Overview

E-Shop is a single-page application that provides a complete e-commerce experience. Users can browse products, view details, manage their shopping cart, maintain a wishlist, and place orders. The application features user authentication with login and signup functionality.

## Features

- Responsive design that works on desktop, tablet, and mobile devices
- Product catalog with category filtering and search functionality
- Detailed product pages with images and specifications
- Shopping cart management
- Wishlist functionality
- User authentication (login and registration)
- Order management system
- Contact form for customer inquiries
- About us section with company vision and values
- Customer testimonials
- Fast delivery and easy returns information

## Technologies

- Angular 19.2
- TypeScript 5.7
- Bootstrap 5.3
- ng-bootstrap 18.0
- RxJS 7.8
- Font Awesome icons

## Getting Started

### Prerequisites

- Node.js (version 18 or higher recommended)
- npm package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open your browser and navigate to:

```
http://localhost:4200
```

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── Components/
│   │   ├── home/           # Home page component
│   │   ├── products/       # Products listing
│   │   ├── details/        # Product details
│   │   ├── cart/           # Shopping cart
│   │   ├── wish-list/      # Wishlist
│   │   ├── orders/         # Order management
│   │   ├── log-in/         # Login page
│   │   ├── sign-up/        # Registration page
│   │   ├── header/         # Navigation header
│   │   ├── footer/         # Page footer
│   │   ├── about-us/       # About us page
│   │   ├── vision/         # Company vision
│   │   ├── values/         # Company values
│   │   ├── contact-us/     # Contact page
│   │   └── not-found/      # 404 page
│   ├── Services/
│   │   ├── static-products.service.ts  # Product data service
│   │   ├── cart.service.ts             # Cart management
│   │   ├── wish-list.service.ts        # Wishlist management
│   │   └── auth.service.ts             # Authentication service
│   ├── Models/
│   │   ├── iproducts.ts    # Product interface
│   │   ├── icategories.ts  # Category interface
│   │   ├── iuser.ts        # User interface
│   │   └── cart-data.ts    # Cart data interface
│   ├── Pipes/
│   │   ├── stock-status.pipe.ts
│   │   ├── egy-id.pipe.ts
│   │   └── credit-card-id.pipe.ts
│   ├── Directives/
│   │   └── high-light-app.directive.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── assets/
└── styles.css
```

## Available Routes

| Route | Description |
|-------|-------------|
| `/Home` | Home page with featured products and company info |
| `/products` | Full product catalog |
| `/details/:id` | Individual product details |
| `/cart` | Shopping cart |
| `/wish-list` | Saved wishlist items |
| `/order` | Order history and management |
| `/login` | User login |
| `/sign-up` | User registration |
| `/about` | About us page |
| `/about/vision` | Company vision |
| `/about/values` | Company values |
| `/contact` | Contact form |
| `**` | 404 Not Found page |

## Services

### StaticProductsService

Manages product data with methods:
- `getAllproducts()` - Returns all products
- `getProductById(id)` - Returns a specific product
- `getProductByCatId(catId)` - Returns products filtered by category

### CartService

Handles shopping cart operations:
- Add items to cart
- Remove items from cart
- Get cart items count

### WishListService

Manages wishlist functionality:
- Add items to wishlist
- Remove items from wishlist
- Get wishlist items count

### AuthService

Handles user authentication:
- User login
- User registration
- Current user state management
- Logout functionality

## Components

### Header Component

The main navigation bar containing:
- Logo and brand name
- Navigation links
- Search functionality
- Cart icon with item count
- Wishlist icon with item count
- User account dropdown with login/logout options

### Footer Component

Site footer containing:
- Company contact information
- Product category links
- Navigation links
- Social media links
- Newsletter subscription form
- Copyright information

### Home Component

The landing page featuring:
- Hero section with call-to-action
- Category browsing
- Featured products grid
- Services overview
- Customer testimonials
- Partner brands

### Products Component

Displays all available products with:
- Category filtering
- Search functionality
- Product cards with images and prices

### Cart Component

Shopping cart management:
- List of cart items
- Quantity adjustments
- Remove items
- Total price calculation

## Development Notes

- The application uses standalone components (Angular 19 feature)
- All styles use CSS without preprocessors
- Product data is managed through a static service (can be replaced with API calls)
- The application supports hot module replacement during development

## License

This project is for educational and development purposes.
