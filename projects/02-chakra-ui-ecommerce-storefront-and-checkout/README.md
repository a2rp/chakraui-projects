# 02 - Chakra UI E-commerce Storefront & Checkout

Northstar Market is a frontend-only, multi-route storefront demo built with Chakra UI. It brings together a considered product catalog, responsive shopping flows, wishlist, local cart, and a validated three-step checkout.

![Northstar Market storefront](screenshot.png)

**Live site:** [02-chakra-ui-ecommerce-storefront-a.vercel.app](https://02-chakra-ui-ecommerce-storefront-a.vercel.app)  
**Project directory:** `projects/02-chakra-ui-ecommerce-storefront-and-checkout`

## Features

- Responsive Northstar Market storefront with shared brand logo, light/dark theme, mobile navigation, active route state, and distinct footer Home (`/`) and Shop (`/shop`) links plus a credit linking to Ashish Ranjan's website.
- Home page with editorial hero, collection shortcuts, featured products, and shop links.
- Searchable catalog with category, maximum price, and highly-rated filters; featured, popularity, and price sorting; result counts and an empty state.
- Product detail pages with product information, color and size options, quantity controls, stock notes, related products, wishlist, and add-to-bag behavior.
- Cart with quantity updates, item removal, subtotal, shipping threshold, `WELCOME10` demo code, order total, and checkout handoff.
- Wishlist with saved products and an empty state.
- Three-step checkout for customer details, delivery, and review. The flow validates required fields and creates a local demo order without requesting payment details.
- Confirmation page showing order number, item summary, delivery method, and address.
- Cart, wishlist, last demo order, and theme preference persist in this browser using `localStorage`. Use **Reset demo data** in the footer to clear the store demo state.
- Vercel SPA rewrite for direct route visits and browser refresh.

## Routes

| Route | Page |
| --- | --- |
| `/` | Storefront home |
| `/shop` | Search, filters, and product catalog |
| `/product/:slug` | Product detail |
| `/cart` | Shopping bag and order summary |
| `/checkout` | Contact, delivery, and order review |
| `/order-confirmation` | Most recent demo order |
| `/wishlist` | Saved products |
| `/about` | Our story |
| `/help` | Help and contact |
| `/shipping` | Shipping and returns |
| `/privacy` | Privacy information |

## Run locally

```bash
cd projects/02-chakra-ui-ecommerce-storefront-and-checkout
npm ci
npm run dev
```

Useful checks:

```bash
npm test
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

`test:e2e` starts an isolated Vite server, exercises the main shopping and checkout flows in headless Chromium, and refreshes the screenshots below.

## Screenshots

### Home, shopping, and footer

![Home page](screenshots/home.png)

![Shop catalog](screenshots/shop.png)

![Footer navigation with separate Home and Shop destinations](screenshots/footer.png)

![Product detail](screenshots/product-detail.png)

### Saved items and checkout

![Wishlist](screenshots/wishlist.png)

![Shopping bag](screenshots/cart.png)

![Checkout contact step](screenshots/checkout-contact.png)

![Checkout delivery step](screenshots/checkout-delivery.png)

![Checkout review step](screenshots/checkout-review.png)

![Order confirmation](screenshots/order-confirmation.png)

![Dark theme product detail](screenshots/dark-theme.png)

### Mobile navigation and not found

![Mobile menu](screenshots/mobile-menu.png)

![Not found page](screenshots/not-found.png)

### Customer information

![About Northstar](screenshots/about.png)

![Help and contact](screenshots/help.png)

![Shipping and returns](screenshots/shipping.png)

![Privacy details](screenshots/privacy.png)

## Demo boundaries

This project has no backend, account system, inventory service, email delivery, or payment integration. Product content and order behavior are sample data held in the current browser. A demo confirmation does not represent a real purchase or shipment.

## Credits

Built by [Ashish Ranjan](https://www.ashishranjan.net). The shared logo asset is stored in `public/logo.png`.
