# SHOP.CO – eCommerce Website

A responsive clothing store front-end built with **Bootstrap 5** and **Sass**.

## Pages

- `index.html` – Home page (hero, brands, new arrivals, top selling, browse by style, customer reviews)
- `category.html` – Category page with filters, product grid and pagination

## Tech Stack

- HTML5
- Bootstrap 5
- Sass (SCSS)
- Font Awesome
- Vanilla JavaScript

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Compile the Sass into CSS:
   ```bash
   npm run sass:build
   ```
   Or watch for changes while developing:
   ```bash
   npm run sass:watch
   ```
3. Open `index.html` in your browser.

## Project Structure

```
├── index.html
├── category.html
├── images/        # Product, brand and icon images
├── js/            # Bootstrap bundle + script.js
├── scss/          # Styles (styles.scss, bootstrap.scss, font-awesome.scss)
├── webfonts/      # Integral CF and Font Awesome fonts
└── package.json
```

## Features

- Sticky navbar that changes background on scroll
- Customer reviews slider
- Category page with product cards and pagination
- Fully responsive layout

## License

MIT
