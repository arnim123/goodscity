# GoodsCity — “The Good Living Home” UI/UX Prototype Prompt

## Role

Act as a senior UI/UX designer, creative director, and front-end developer. Create a high-fidelity, responsive **UI prototype** for GoodsCity in `/Users/admin/Downloads/goodscity`.

## Scope: UI Only

Build the visual experience and clickable front-end interface only. Do **not** build a production ecommerce system, backend, database, authentication, payment flow, admin panel, or live WooCommerce integration.

- Use local mock data and local image assets.
- Cart, wishlist, search, filters, tabs, modals, drawers, menus, and form states should work in the browser using local client state.
- Forms should use the real field layouts and client-side validation, but must clearly be prototypes: do not send emails, upload files, store personal data, or claim a submission succeeded.
- Checkout should stop at a visually clear “Checkout UI placeholder” button or screen. Do not simulate a successful payment.
- Structure the UI cleanly so a backend can be connected later, but do not spend time on APIs or server logic now.
- Deliver a polished, working design prototype—not a mood board or static image.

## Project Objective

Redesign GoodsCity as **“The Good Living Home”**—a warm, editorial lifestyle store for thoughtfully designed home appliances. The interface should feel premium, inviting, and rooted in a contemporary Indian home while remaining clear and easy to shop.

Every visual section should support one of five goals: discover products, understand a product, move toward the cart, build trust, or access support. The result should look like a distinctive consumer brand, not a generic electronics template.

## Source Material to Reuse

Use `https://goodscity.in/` and the files in `/Users/admin/Downloads/goodscity/reference/` as the source of truth.

Reuse the existing GoodsCity logo, product images, product gallery images, homepage composites, feature icons, brand copy, About Us content, contact details, support descriptions, policy headings, and form fields. Do not use other brands’ images, unrelated stock products, or AI-generated product images.

Do not invent products, prices, discounts, reviews, ratings, certifications, specifications, statistics, or unsupported claims. If data is unavailable, omit it or use a clearly marked design placeholder.

Clean up the presentation without changing facts:

- Convert long keyword-stuffed product names into concise display names while retaining relevant details in the product-page content.
- Proofread grammar and improve hierarchy while keeping the original brand meaning.
- Do not place essential prices, product names, or feature details only inside promotional images.
- Prefer original high-resolution product images and gallery assets. Verify actual image formats because several legacy files have misleading extensions.

### Brand Facts and Content to Keep

- Tagline: **“BRING GREAT THINGS HOME.”**
- About story: GoodsCity blends **40 years of traditional expertise** with **10 years of modern technology** to create reliable, high-performance in-house products. It is a startup loved by **more than one lakh customers in the last four years**.
- Promise: thoughtfully designed products make daily life seamless and refreshing for every age.
- Support: **1-year warranty**, **365 days of dedicated customer support**, spare-part assistance, and product guidance.
- Services: return gifts and bulk orders.
- Current brand statement: “At GoodsCity, we believe that each of us must maximise the potential of every day, no matter the age. Our vision is to provide beyond the limits of the home, and fulfil every need for a seamless life.”
- Phone and WhatsApp: `+91 890 890 1290`
- Email: `help@goodscity.in`
- Address: DB Brands Pvt. Ltd., Plot No. 5, Mataji Logistics Park, Behind Tilakraj CNG Pump, Urali Dewachi, Mantarwadi, Pune, Maharashtra 412 308.
- Social channels: Instagram, Facebook, LinkedIn, YouTube, WhatsApp.

### Catalogue Content for the UI

Create a local typed catalogue of the current visible products so all relevant UI pages feel realistic and connected. The live shop has approximately 22 products across product families including garment steamers and steam irons, multi-cook kettles, portable juicers and blenders, electric spin scrubbers, a handheld vacuum, food choppers, room heaters, a foldable steamer hanger, and a luggage weighing scale.

Preserve real product names, product codes such as GC-0111, GC-161, GC271, GC281, GC221, GC231, GC241, GC251, GC291, GC301, GC201, GC211, GC261, GC141, GC171, GC151, and GC121; real prices, sale prices, stock states, images, and existing category relationships wherever available.

The existing store taxonomy includes Cookware & Dining, Cosmetics, Health & Wellness, Home Appliances, Portable Juicer, Kitchen Appliances, and Uncategorized. Keep useful categories, but remove “Uncategorized” from visible navigation by mapping products into meaningful customer-facing collections.

## Theme and Art Direction

### Concept: “The Good Living Home”

Evoke a beautifully lived-in modern Indian home in soft morning light: warm plaster walls, natural wood, linen, stone, ceramic, subtle greenery, and GoodsCity appliances arranged naturally within everyday rituals.

The aesthetic should be calm, tactile, warm, and editorial. Avoid dark industrial styling, overly technical appliance-store visuals, visual clutter, excessive gradients, glassmorphism, neon accents, and generic template cards.

### Design System

- **Color palette:** warm ivory `#F7F1E7`, linen `#EDE3D3`, espresso/ink `#25231F`, terracotta `#B65F42`, muted olive `#5C6651`, honey `#D8A45E`, and white. Use terracotta and olive selectively for actions, highlights, and accents.
- **Typography:** a characterful editorial serif such as Fraunces for large display headings, paired with a clean sans-serif such as DM Sans or Manrope for body copy, navigation, prices, badges, and controls. Use fluid type sizes and generous line spacing.
- **Grid and spacing:** desktop 12-column editorial grid with intentional asymmetry; spacious sections; thin warm dividers; generous breathing room; consistent 8px spacing logic.
- **Shapes:** restrained soft radii, subtle paper-like cards, delicate borders, and restrained shadows. Avoid floating every element in an oversized rounded rectangle.
- **Photography:** GoodsCity products remain the visual heroes. Use clean cutouts, warm neutral backgrounds, consistent image ratios, and lifestyle composition built only from existing brand assets or tasteful abstract backgrounds.
- **Icons:** slim, consistent line icons for support, warranty, search, account, wishlist, cart, and commerce states.
- **Motion:** subtle image reveal, restrained hover lift, hotspot feedback, smooth drawers, and gentle cart confirmation. Never animate continuously or interfere with reading.

### Voice and Content Hierarchy

Use warm, direct, confident copy with short benefit-led headings. Preserve GoodsCity’s existing facts and tone while removing repetition and keyword-heavy phrasing. Every section needs a clear heading, brief supporting copy, and an obvious next action.

## Recommended Front-End Setup

Create a front-end-focused Next.js App Router project using TypeScript and Tailwind CSS, or an equivalent lightweight React setup if it produces the same result faster. Keep the code organised by pages, reusable components, design tokens, typed mock data, and local assets.

- Use local static/mock data from the current site.
- Store imagery under `public/images/` with clear descriptive filenames and an asset manifest.
- Do not call external APIs or add backend dependencies.
- Keep interactive state accessible and avoid overengineering.
- Include a README explaining how to run the prototype and which actions are intentionally local-only.

## Screens and Routes

Build styled, navigable UI for:

1. `/` — Home
2. `/shop/` — Product catalogue
3. `/product-category/[slug]/` — Category or curated collection view
4. `/product/[slug]/` — Product detail
5. `/about-us/` — Brand story
6. `/forms/` — Support hub; `/support/` may point to the same experience
7. `/contact-us/` — Contact form and store information
8. `/complaint-form/` — Complaint form
9. `/warranty-registration/` — Warranty registration form
10. `/extended-warranty/` — Extended warranty form
11. `/policies/`, `/privacy-policy/`, `/terms-and-conditions/` — Policy layouts using existing content
12. `/cart/` — Cart UI
13. `/wishlist/` — Saved items UI
14. Search overlay/results, empty states, and a designed 404 page

Preserve existing URL patterns where practical so later development can reuse the structure.

## Homepage UI

Design the homepage as a complete editorial story:

1. **Announcement bar:** slim, refined strip with verified messages such as 1-year warranty and 365-day support. Do not add unconfirmed delivery or payment claims.
2. **Sticky header:** GoodsCity logo; Home; Shop with category mega-menu; About Us; Support & Care dropdown; search; wishlist; cart count. On mobile use a well-designed full-screen menu.
3. **Hero:** warm, spacious composition using real GoodsCity product imagery. Headline: **“Bring Great Things Home.”** Supporting line about thoughtfully designed appliances for everyday life at every age. Primary CTA: **Shop the Collection**; secondary CTA: **Find Your Everyday Essential**. Add a small trust row for warranty, support, and all-ages design.
4. **Why GoodsCity:** four refined value cards using the current messages: Innovative Products, Seamless Daily Life, Suitable for All Ages, and 365 Days Customer Support. Reuse the original icons if they suit the new visual system.
5. **Shop by Everyday Ritual:** editorial collection cards such as Cook & Nourish, Steam & Style, Clean & Refresh, Heat & Comfort, and Blend & Go. Map them to real products and link to collection views.
6. **Shop the Home:** a shoppable lifestyle scene with 3–4 product hotspots. Each opens a compact product preview. On mobile, show a “Shop the Scene” horizontal product carousel beneath the image rather than depending on hover.
7. **Featured Products:** responsive product grid with real imagery, clean names, sale/original prices, discount badges, stock states, quick view, wishlist, and quick-add feedback. Use “Best Sellers” only if real sales data exists; otherwise keep “Featured Products.”
8. **Product spotlight:** large editorial feature for one or two flagship products, with real features, gallery image, price, and CTA. Use tabs or dots to switch products.
9. **About teaser:** visual collage and short brand story with the verified 40-year, 10-year, and one-lakh-customer proof points. CTA: **Our Story**.
10. **Support & Care:** warm panel explaining the warranty and support promise with clear links to Contact Us, Warranty Registration, Complaint Form, Extended Warranty, and WhatsApp.
11. **Bulk orders and return gifts:** practical branded callout reusing the current service message with a “Talk to Us” CTA.
12. **Testimonials:** use only genuine supplied reviews and ratings. Otherwise omit.
13. **Footer:** white signature logo, concise brand summary, address, phone, email, navigation, policies, social links, WhatsApp CTA, and DB Brands copyright. Keep the floating WhatsApp control present but unobtrusive.

## Key UI Experiences

### Shop / Collection UI

- Use the existing welcome line: “Thank you for choosing us! Bring great things home.”
- Show category tabs or pills, an attractive filter sidebar/drawer, price range UI, relevant tags, sorting, active filter chips, and clear/reset controls.
- Provide desktop grid/list toggle if it improves usability, with a mobile filter drawer.
- Use consistent product-card anatomy: image, sale/stock badge, wishlist, concise title, price, optional original price, quick view, and add-to-cart state.
- Make filtering and sorting work against the local mock catalogue so the interface can be evaluated realistically.
- Include pleasant loading skeletons, no-results, and pagination/load-more UI without losing the premium feel.

### Product Detail UI

- Large gallery with thumbnail strip, mobile swipe cues, and a lightbox/zoom modal.
- Sticky desktop buy box; clear mobile order with gallery first and purchase controls immediately after key details.
- Show clean product name, product code if known, price and sale price, stock status, brief real description, quantity stepper, Add to Cart, wishlist, WhatsApp enquiry, and compact warranty/support reassurance.
- Tabs or accordions for Description, What’s in the Box, Specifications/Features, and Warranty/Support using only existing verified content.
- Related products or “Complete the Home” cards.

### Cart, Wishlist, and Search UI

- Global slide-over mini-cart showing item thumbnails, names, prices, quantity steppers, remove, subtotal, checkout placeholder, and an empty state.
- Full cart page with matching summary panel and return-to-shop CTA.
- Wishlist toggle and saved-items page using local state.
- Search overlay with immediate mock suggestions across product names, SKUs, and categories.
- Add-to-cart interaction should feel polished: button feedback, cart count update, optional drawer opening, and accessible announcements.

### About Us UI

Turn the existing About content into an elegant story page: opening introduction, 40-year/10-year expertise narrative, one-lakh-customer milestone, mission statement, quality and support promise, bulk-order service, social links, and CTAs to Shop and Support. Use warm product or detail imagery without inventing new facts.

### Support Hub and Form UIs

Create a support hub using “Happy to help! Please choose your query from the list below.” and attractive, clear cards for Complaint Form, Warranty Registration, Extended Warranty, and Contact Us.

Design the forms as polished, trustworthy interfaces with section grouping, clear required indicators, helper text, accessible validation, upload dropzones, and prototype success/error preview states. Keep the following real fields:

- **Contact:** Your Name, Your Email, Your Message, plus store address/map link/phone/email.
- **Complaint Form:** Full Name; Phone Number (10 digits); Email; Address; City; State/Province; Product Name dropdown; Place of Purchase dropdown; Date of Purchase; Your Complaint; Invoice Copy upload; Order ID/Invoice Number.
- **Warranty Registration:** Full Name; Phone Number (10 digits); Email; Product Name; Place of Purchase; Order ID/Invoice Number; Invoice Copy upload; Product Serial Number.
- **Extended Warranty:** preserve the headline “1 year is not enough? How about 6 more months?” and the rule that at least two GoodsCity products must have been purchased. Fields: Full Name; Phone Number; Email; Product Name; Place of Purchase; first product Order ID/Invoice Number; second product Order ID/Invoice Number; Invoice Copy upload; Product Serial Number; screenshot upload proving the additional purchase.

For the UI prototype, validate locally where practical, but make it explicit that no data is sent or uploaded. Do not display a fake real-world confirmation.

### Policies

Use the existing Privacy Policy and Terms & Conditions content in a clean reading layout with a policy navigation sidebar or table of contents.

## Responsive and Accessible UI Requirements

- Design mobile-first from 360px through wide desktop; verify 390px, 768px, 1024px, and 1440px.
- No clipped text, overlapping elements, horizontal scrolling, or hover-only controls.
- Meet WCAG 2.2 AA where applicable: semantic landmarks and headings, skip link, keyboard navigation, visible focus rings, accessible names, labelled inputs, strong contrast, descriptive image alt text, 44px touch targets, and reduced-motion handling.
- Use responsive images with explicit dimensions and modern formats. Lazy-load below-the-fold media; do not ship unnecessarily huge assets.
- Prioritise visual polish without sacrificing load speed or usability.

## Deliverables and Acceptance Criteria

Leave a complete, runnable front-end prototype in `/Users/admin/Downloads/goodscity` containing:

- Cohesive “Good Living Home” design tokens and reusable UI components.
- A polished responsive homepage.
- Clickable Shop, collection, product-detail, search, wishlist, and cart UI using the local mock catalogue.
- Styled About Us, Support hub, Contact Us, Complaint Form, Warranty Registration, Extended Warranty, and policy screens.
- Local reuse of existing product and brand imagery with sensible filenames.
- A concise `docs/ui-inventory.md` listing the screens, mock data, image sources, and interactions that are intentionally local-only.
- A README explaining how to run the prototype and what is not connected yet.
- No backend, live checkout, email sending, file upload, API keys, invented claims, fake reviews, or misleading success states.

Before finishing, evaluate the interface as a creative director and a first-time customer: the brand must feel warm and distinctive, every screen must feel part of one visual world, product discovery must be clear, support must feel approachable, and the prototype must be easy to hand off for later ecommerce development.
