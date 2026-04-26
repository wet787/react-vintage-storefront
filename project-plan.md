# Project Plan

## Project Goal

This project is a React e-commerce storefront designed for showcasing vintage, new, and pre-owned items.

The first version focuses on a clean front-end storefront with product cards, product images, item details, and responsive layout.

## Future Features

- Admin product upload workflow
- Payment processing integration
- Shipping calculator
- Product filtering and search
- Secure checkout flow
- Inventory management

## Search and Filtering

A search bar and category filter were added to improve product browsing.

The search feature allows users to search products by name, brand, or description. The category dropdown allows users to filter items by product category.

A dynamic result count was also added, along with an empty-state message when no products match the search criteria.

## Search and Filtering

A search bar and category filter were added to improve product browsing.

The search feature allows users to search products by name, brand, or description. The category dropdown allows users to filter items by product category.

A dynamic result count was also added, along with an empty-state message when no products match the search criteria.

## Cart Preview Feature

A front-end cart preview was added to improve the shopping experience.

Users can add products to a shopping bag, view selected items, remove items, and see a running total. Duplicate products are prevented by checking whether the selected item already exists in the cart.

This version does not process payments yet. The cart preview is intended to demonstrate front-end state management before adding a checkout integration such as Stripe.

## Product Data Expansion

The storefront product data was expanded to include a larger sample inventory.

The product list now includes multiple categories such as jackets, dresses, accessories, tops, bottoms, and sweaters. Each product includes key e-commerce fields such as name, brand, category, condition, size, color, price, image, and description.

This makes the storefront feel more realistic and improves the value of search, filtering, and cart preview features.

## Security Considerations

This storefront is currently a front-end prototype. If the project were expanded into a production e-commerce platform, the following security controls would be important:

- Use Stripe Checkout or another trusted payment provider so card data is not stored or processed directly by the application.
- Store API keys and secrets in environment variables instead of hardcoding them in the source code.
- Require authentication for admin product management features.
- Validate and sanitize product form inputs before saving data.
- Restrict admin actions using role-based access control.
- Use HTTPS for all deployed environments.
- Protect image uploads by validating file type and file size.
- Use secure database rules if using Firebase, Supabase, or another backend service.
- Avoid exposing sensitive customer or order data in the browser.
- Keep dependencies updated and review security alerts from GitHub Dependabot.
