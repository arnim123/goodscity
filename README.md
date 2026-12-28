# GoodsCity — The Good Living Home

A high-fidelity, responsive, **UI-only** storefront prototype for GoodsCity. It reimagines the existing store as a warm editorial home-and-lifestyle brand while keeping shopping, product discovery and support easy to use.

The prototype runs locally with plain HTML, CSS and JavaScript, a small Node static server, typed catalogue-shaped mock data and local GoodsCity imagery. It has no installable dependencies, backend, database, accounts, payments or live WooCommerce connection.

## Run locally

Requirements: Node.js 18 or newer and a modern browser.

```bash
cd /Users/admin/Downloads/goodscity
npm start
```

Open <http://127.0.0.1:4173>.

Useful commands:

```bash
npm run check                         # Syntax-check data, app and server files
HOST=0.0.0.0 PORT=8080 npm start      # Choose a host and port
```

No `npm install` step is needed. The custom server in `server.mjs` serves the single-page app shell for clean URLs and serves static files from `assets/`, `public/images/`, `docs/` and `reference/`.

## What is included

- **Home:** announcement strip, sticky navigation with labelled search, commerce-focused hero with search and featured-product buy card, shopping-promise rail, compact category tiles, the featured Good Living Edit grid, factual savings shelf, switchable spotlight, Shop the Home scene, compact Why GoodsCity and About sections, Support & Care, bulk-order banner, footer and WhatsApp help.
- **Shop and collections:** compact retail header with live catalogue facts (piece count, lowest price, in-stock count and current maximum saving), collection pills, catalogue search, desktop filters, mobile filter drawer, price ceiling, availability, product tags, five sort modes, active-filter chips, reset, grid/list toggle, load-more, loading skeletons and no-results state.
- **Product detail:** gallery and thumbnails with zoom cue, lightbox, sticky buy box with verified key features, stock and savings, quantity stepper, labelled wishlist control, WhatsApp enquiry, mobile sticky purchase bar, Description / Specifications & Features / What’s in the Box / Warranty & Support tabs, and related products.
- **Cart and wishlist:** mini-cart drawer, full cart page, local totals, quantity controls, remove, wishlist toggle and saved-items page.
- **Search:** header overlay with live suggestions and a dedicated results route with empty state.
- **Brand and support:** About Us, Support hub, Contact, Complaint, Warranty Registration, Extended Warranty, Policies, Privacy Policy and Terms & Conditions.
- **System screens:** designed 404 page, toast confirmations, mobile navigation drawer and reduced-motion support.

The complete screen, content, catalogue and asset inventory is in [`docs/ui-inventory.md`](docs/ui-inventory.md).

## Project structure

```text
goodscity/
├── index.html                  App shell, metadata and font links
├── server.mjs                  Dependency-free static server and SPA fallback
├── package.json                Start and syntax-check scripts
├── assets/
│   ├── css/styles.css          Design tokens, components, responsive and motion rules
│   └── js/
│       ├── data.js             Typed-shape local catalogue, collections and policies
│       └── app.js              Router, views, state, overlays, forms and interactions
├── public/images/              Reused GoodsCity brand, product and lifestyle imagery
├── docs/ui-inventory.md        Screen, data, image and local-behaviour inventory
├── reference/                  Original HTML and asset snapshots used as source material
├── PROJECT_PROMPT.md           Original project brief
└── UI_PROMPT.md                UI-only brief
```

`assets/js/data.js` uses JSDoc-style catalogue shapes rather than a build-time TypeScript compiler, keeping the prototype dependency-free. It can be moved to a typed data module or CMS/WooCommerce adapter without changing the view components substantially.

## Design system

The visual direction is **The Good Living Home**: soft morning light, warm plaster, linen, wood, stone, ceramic and restrained greenery. The interface avoids dark industrial styling, glass effects, neon and generic electronics-store templates.

- **Palette:** ivory `#F7F1E7`, linen `#EDE3D3`, espresso/ink `#25231F`, terracotta `#B65F42`, muted olive `#5C6651`, honey `#D8A45E`, plus white and semantic success/danger tones.
- **Typography:** Fraunces for editorial display headings and DM Sans for body/interface text, with local serif and sans-serif fallbacks.
- **Layout:** 12-column editorial rhythm at desktop, generous whitespace, asymmetric compositions, thin warm dividers, restrained radii and soft shadows.
- **Components:** buttons, product cards, pills, fields, upload dropzones, filter controls, drawers, modals, tables, breadcrumbs, search results, toast and empty states.
- **Motion:** gentle reveals, lifts and drawer transitions; all disabled under `prefers-reduced-motion: reduce`.
- **Accessibility:** semantic landmarks and headings, one `h1` per screen, skip link, keyboard-operable overlays, focus management, visible focus rings, labelled controls, live regions, descriptive alt text, 44px minimum interactive targets and responsive layouts from small mobile upward.

## Local state and prototype boundaries

All commerce behaviour is client-side mock behaviour.

| Area | What works in this prototype | What is intentionally not connected |
|---|---|---|
| Catalogue | 22 local products, 5 curated collections, prices, compare-at prices and stock states | Live inventory, pricing rules, CMS or WooCommerce sync |
| Cart | Add, quantity, remove, subtotal, savings, mini-cart and full cart; saved in this browser | Tax, delivery, coupons, real orders or server cart |
| Checkout | Clearly labelled placeholder modal | Customer details, address, delivery selection, payment, order creation |
| Wishlist | Toggle and saved-items page; persisted in this browser | Accounts or cross-device sync |
| Search and filters | Local matching across names, codes, collections and product copy; sort/filter/pagination UI | Search service, analytics or personalised results |
| Forms | Field layout, client-side validation, error summary, file-name preview and non-submitting preview states | Email, support tickets, uploads, registration, eligibility assessment or data storage |
| WhatsApp/contact links | Open outbound phone, email, WhatsApp, map and social destinations | In-app messaging, CRM, tracking or support automation |
| Backend | No API requests are made by the app | Authentication, payments, admin, database, integrations |

### Browser storage

Only two keys are written:

- `goodscity_ui_cart_v1` — product IDs and quantities
- `goodscity_ui_wishlist_v1` — saved product IDs

They are browser-local and are not sent anywhere. Clear them from browser site data, or in the console:

```js
localStorage.removeItem("goodscity_ui_cart_v1");
localStorage.removeItem("goodscity_ui_wishlist_v1");
location.reload();
```

No personal details, messages, form entries or file contents are persisted. Files selected in upload fields stay on the device and are used only for local filename/type/size validation and preview. A file must be selected again after leaving an edit-preview state.

### Form preview behaviour

Contact, Complaint, Warranty Registration and Extended Warranty forms validate locally and then show an explicit **preview / not submitted** state. Copy makes clear that nothing was sent, stored, uploaded, registered, assessed or turned into a ticket. The user can return to edit details or use a real phone, email or WhatsApp contact link.

### Checkout placeholder

“Checkout placeholder” opens a modal explaining that the prototype stops before checkout. No delivery or payment fields are shown, no payment is simulated and no order is created.

## External resources

The app itself makes no API or data requests. `index.html` links Google Fonts for Fraunces and DM Sans; if unavailable, the local fallback font stacks keep the interface usable. Phone, email, WhatsApp, Google Maps and social links only open when a visitor activates them.

## Content and asset notes

- GoodsCity brand copy, contact information, product names/codes, prices, stock states, descriptions, features, specifications and policy text were sourced from `goodscity.in` and the saved pages/assets in `reference/`.
- Product titles were shortened for cards and navigation while fuller source titles remain on product-detail pages.
- Product imagery and brand marks are GoodsCity assets. No AI-generated product images or third-party brand imagery are included. See the provenance table in `docs/ui-inventory.md`.
- Reviews and ratings are intentionally omitted because no verified review dataset was supplied.
- Verified packing lists were available only for `GC-0111`; other products show a transparent “not verified yet” message with a WhatsApp support link rather than an invented list.
- **Before production launch:** resolve the policy contact and platform discrepancies documented in `docs/ui-inventory.md`, verify every specification and packing list against current source records, replace snapshot-derived low-resolution assets where master files exist, and confirm legal copy.

## Handoff points for future ecommerce work

The prototype is deliberately organized so backend work can replace local adapters without rebuilding the UI:

1. **Catalogue:** `assets/js/data.js` is the single local source. Replace it with a typed catalogue service or hydrated server data.
2. **Routing:** `resolveRoute()` and `navigate()` in `assets/js/app.js` handle clean URLs. The same routes can become Next.js/Remix/React Router routes or remain server-rendered pages.
3. **Cart and wishlist:** `loadCart`, `saveCart`, `loadWishlist`, `saveWishlist`, `addToCart`, `changeCartQty` and `removeCartItem` are the current local-state boundary.
4. **Forms:** `validateForm()` and `handleFormSubmit()` are the UI boundary. A production implementation should keep the existing field/accessibility structure and replace preview handling with authenticated API submission, server validation, upload storage and honest success/error responses.
5. **Checkout:** `renderModal()` contains the placeholder. A real checkout route belongs behind that CTA, not inside the UI prototype.
6. **Content:** replace hard-coded brand/support copy with a CMS only after the policy and claim review is complete.

## Validation and review

Run `npm run check` after edits. Before release, also test the main routes and all overlay/form states in a real browser at `360px`, `390px`, `768px`, `1024px` and `1440px`, including keyboard-only navigation and reduced motion.

The prototype is intended as a polished design and interaction foundation, not a production storefront.
