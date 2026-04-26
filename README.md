# React E-Commerce Storefront for Vintage and New Clothing

## 📌 Project Overview

This project is a React-based e-commerce storefront prototype designed for showcasing vintage, new, and pre-owned clothing and accessories.

The storefront includes product cards, search functionality, category filtering, condition filtering, price sorting, a shopping bag preview, and a responsive layout.

This project was built as a front-end prototype to demonstrate React component structure, state management, filtering logic, cart-style interaction, and security-aware e-commerce planning.

## 🎯 Objective

The objective of this project was to build a clean and interactive storefront interface that could later be expanded into a full e-commerce platform.

This project focuses on:

- Building a responsive React storefront
- Displaying product inventory from a data file
- Searching products by name, brand, or description
- Filtering products by category
- Filtering products by condition
- Sorting products by price or name
- Adding products to a shopping bag preview
- Removing products from the shopping bag
- Documenting future production security considerations

## 🛠️ Tools Used

| Tool       | Purpose                                                   |
| ---------- | --------------------------------------------------------- |
| React      | Front-end user interface                                  |
| Vite       | React project setup and development server                |
| JavaScript | Component logic, state management, filtering, and sorting |
| CSS        | Styling, layout, responsiveness, and visual design        |
| GitHub     | Version control and project documentation                 |
| VS Code    | Development environment                                   |

## 🧱 Project Features

### Product Inventory

Products are stored in a local JavaScript data file and include:

- Product name
- Brand
- Category
- Condition
- Size
- Color
- Price
- Image
- Description

### Search

Users can search products by:

- Name
- Brand
- Description

### Filters

Users can filter products by:

- Category
- Condition

### Sorting

Users can sort products by:

- Featured order
- Price: Low to High
- Price: High to Low
- Name: A to Z

### Shopping Bag Preview

Users can:

- Add products to the bag
- Prevent duplicate items
- Remove products from the bag
- View a running total

## 📂 Project Structure

```text
react-vintage-storefront/
│
├── README.md
├── screenshots/
│   ├── 01-homepage-hero.png
│   ├── 02-product-grid.png
│   ├── 03-search-feature.png
│   ├── 04-filter-and-sort.png
│   ├── 05-cart-preview.png
│   └── 06-mobile-responsive.png
│
├── notes/
│   └── project-plan.md
│
├── src/
│   ├── assets/
│   │   └── products/
│   │
│   ├── components/
│   │   ├── FilterBar.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductGrid.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── index.html
```

## 📸 Project Screenshots

### 1. Homepage Hero

The storefront opens with a clean boutique-style hero section and navigation links.

![Homepage Hero](./screenshots/01-homepage-hero.png)

---

### 2. Product Grid

The product grid displays new and pre-owned clothing and accessories using reusable React product cards.

![Product Grid](./screenshots/02-product-grid.png)

---

### 3. Search Feature

The search feature allows users to search by product name, brand, or description.

![Search Feature](./screenshots/03-search-feature.png)

---

### 4. Filter and Sort Controls

Users can filter by category and condition, then sort products by price or name.

![Filter and Sort](./screenshots/04-filter-and-sort.png)

---

### 5. Shopping Bag Preview

The shopping bag preview shows selected items, item details, removal options, and total price.

![Cart Preview](./screenshots/05-cart-preview.png)

---

### 6. Mobile Responsive Layout

The storefront layout adjusts for smaller screens and mobile viewing.

![Mobile Responsive](./screenshots/06-mobile-responsive.png)

## 🔐 Security Considerations

This storefront is currently a front-end prototype. If expanded into a production e-commerce platform, the following security controls would be important:

- Use Stripe Checkout or another trusted payment provider so card data is not stored or processed directly by the application.
- Store API keys and secrets in environment variables instead of hardcoding them in the source code.
- Require authentication for admin product management features.
- Validate and sanitize product form inputs before saving data.
- Restrict admin actions using role-based access control.
- Use HTTPS for all deployed environments.
- Validate uploaded image file type and file size.
- Avoid exposing sensitive customer or order data in the browser.
- Use secure backend/database rules if using Firebase, Supabase, or another backend service.
- Keep dependencies updated and review security alerts from GitHub Dependabot.

## 🚀 Future Improvements

Planned improvements for this project include:

- Admin product upload dashboard
- Image upload support
- Backend product database
- Stripe Checkout integration
- Shipping calculator integration
- Inventory tracking
- Product detail pages
- User authentication for admin features
- Order confirmation workflow

## 🧠 Skills Demonstrated

- React component design
- JavaScript state management
- Product filtering logic
- Product sorting logic
- Reusable components
- Responsive CSS layout
- Cart-style UI behavior
- Front-end project organization
- Security-aware e-commerce planning
- GitHub documentation

## 📌 Conclusion

This project demonstrates a responsive React storefront prototype for vintage, new, and pre-owned items.

The project highlights front-end development skills while also considering future e-commerce security needs such as secure checkout, admin authentication, input validation, and safe handling of customer data.

---

## 👤 Author

**Wetser Santos Feliciano**
