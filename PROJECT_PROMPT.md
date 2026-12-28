# GoodsCity — “The Good Living Home” Ecommerce Build Prompt

## Role

Act as a senior ecommerce creative director, UX strategist, conversion copywriter, accessibility specialist, and full-stack frontend developer. Design and build a production-ready, responsive GoodsCity ecommerce website in `/Users/admin/Downloads/goodscity`.

## Core Objective

Transform GoodsCity from a basic WooCommerce catalogue into **“The Good Living Home”**—a warm, editorial lifestyle store for thoughtfully designed home appliances. The site must feel premium, human, and rooted in a contemporary Indian home, while remaining an efficient ecommerce experience. Every story-driven section must lead naturally to product discovery, adding to cart, learning more, or getting support.

The website is the product. Do not stop at a mood board, static mockup, or homepage-only demo. Deliver a coherent, clickable, responsive site with real product data, functional shopping interactions, content pages, support pages, and forms.

## Source Material and Content Reuse

Use `https://goodscity.in/` as the primary source of truth for products, prices, descriptions, imagery, brand history, contact details, policies, and form requirements. A saved homepage reference and selected original assets are available in `/Users/admin/Downloads/goodscity/reference/`.

You may reuse GoodsCity’s existing logo, product images, product gallery images, homepage composites, icons, brand copy, and factual product information. Do not use product images from other brands, stock imagery that misrepresents the catalogue, or AI-generated products. Do not invent products, prices, discounts, reviews, ratings, certifications, specifications, statistics, or unsupported claims. If a fact is not available from the existing site or supplied data, omit it or mark it clearly for confirmation.

Improve presentation without changing facts:

- Keep the brand name, logo, tagline, product codes, prices, warranty terms, contact information, and policy meaning intact.
- Clean up keyword-stuffed product titles into concise display titles, while retaining full specifications in structured product data.
- Proofread grammar and tone, but retain the existing brand voice and meaning.
- Replace embedded-text promotional images with proper HTML typography wherever possible. Do not put essential product names, prices, or feature details only inside an image.
- Remove “Uncategorized” as a public browsing option by mapping every product to a meaningful category or curated collection.

### Verified Brand Facts to Preserve

- Tagline: **“BRING GREAT THINGS HOME.”**
- Brand promise: innovative home appliances designed to make daily life seamless, refreshing, and easier for every age.
- About Us story: GoodsCity blends **40 years of traditional expertise** with **10 years of modern technology** to create reliable, high-performance in-house products. It is a startup loved by **more than one lakh customers in the last four years**.
- Support promise: good-quality products, **365 days of dedicated customer support**, **1-year warranty** on products, spare-part assistance, and help with product questions.
- Business services: return gifts and bulk orders are offered.
- Brand statement from the current site: “At GoodsCity, we believe that each of us must maximise the potential of every day, no matter the age. Our vision is to provide beyond the limits of the home, and fulfil every need for a seamless life.”
- Contact details: `+91 890 890 1290`, `help@goodscity.in`, WhatsApp `+91 890 890 1290`.
- Address: DB Brands Pvt. Ltd., Plot No. 5, Mataji Logistics Park, Behind Tilakraj CNG Pump, Urali Dewachi, Mantarwadi, Pune, Maharashtra 412 308.
- Social channels: Instagram, Facebook, LinkedIn, YouTube, and WhatsApp. Reuse the existing profile links.

### Current Catalogue to Inventory and Reuse

The live shop currently contains approximately 22 visible products across two listing pages. Build a clean inventory from all current product pages, including every gallery image, price, sale price, stock state, category, description, feature list, and specification.

Product families include:

- **Garment care:** Garment Steamer GC-0111, Garment Steamer GC-161, GOODSCITY 3-in-1 Garment Steamer GC271, Foldable Garment Steamer Hanger GC301, Handheld Steam Iron GC-291, Standing Garment Steamer GC-131, and Standing Garment Steamer GC-181 Double Pole.
- **Cooking and kitchen:** 8-in-1 SmartCook Kettle Pro GC281, Electric Multi Cook Kettle 1.2L, Multifunctional 3-in-1 Electric Kettle GC201, Portable Electric Kettle GC211, and Portable Food Chopper GC261.
- **Blending and travel:** Portable Blender/Juicer GC251, USB Rechargeable Blender GC-141, and USB Rechargeable Blender GC-171 SS Body.
- **Cleaning:** 9-in-1 Electric Spin Scrubber GC221, Ultra Flexi Spin Scrubber GC-231, and Cordless Handheld Vacuum GC241.
- **Heating and comfort:** Room Heater GC-151, 2000W Room Heater, and 2900W Room Heater.
- **Other living essentials:** Luggage Weighing Scale GC-121.

Existing store categories are Cookware & Dining, Cosmetics, Health & Wellness, Home Appliances (including Portable Juicer), Kitchen Appliances, and Uncategorized. Preserve useful taxonomy and URLs, but present a cleaner customer-facing structure.

Existing homepage and product imagery includes the logo files `Correct-GoodsCity-03.png` and `White-Signature-GoodsCity-04.png`; large composites such as `final.png`, `01-1.png`, `main.png`, `Main-image.png`, `Main-Image-Final.jpg`, and `1-main-2.png`; and feature icons such as `innovation.png`, `relax.png`, `age-group.png`, and `helpdesk_15695071-4.png`. Product pages also contain multiple gallery images. Download or copy the originals into the project, create a complete asset manifest, and optimise them for web use. Several legacy files have misleading extensions, so verify real image formats before processing.

## Theme and Art Direction

### Concept: “The Good Living Home”

Create the feeling of a beautifully lived-in modern Indian home in soft morning light: warm plaster walls, natural wood, linen, stone, ceramic, subtle greenery, and appliances placed naturally within everyday rituals. The experience should be calm and sensory, not dark, industrial, cluttered, or gimmicky.

The theme must organise both storytelling and commerce:

- **Discover:** feel at home in a warm, aspirational space.
- **Understand:** see which everyday ritual a product improves.
- **Shop:** get clear names, prices, savings, stock, and actions.
- **Trust:** warranty and support remain visible at decision points.
- **Care:** contact, complaint, warranty, and WhatsApp options are easy to find.

### Visual System

- **Palette:** warm ivory `#F7F1E7`, linen `#EDE3D3`, espresso/ink `#25231F`, terracotta/clay `#B65F42`, muted olive `#5C6651`, honey `#D8A45E`, and white. Use terracotta and olive sparingly for emphasis and commerce actions.
- **Typography:** an elegant, slightly editorial serif such as Fraunces for display headings paired with a clean, highly legible sans-serif such as DM Sans or Manrope for body copy, navigation, prices, and UI. Use fluid type sizes and generous spacing.
- **Layout:** editorial asymmetry informed by a clear 12-column grid; substantial whitespace; rounded but restrained cards; thin warm dividers; photography-led sections; clear visual rhythm.
- **Imagery:** use actual GoodsCity products as the heroes. Prefer crisp product cutouts from the existing catalogue against soft stone, linen, or clay backgrounds. Crop product imagery consistently. Avoid heavy filters and avoid stretching images.
- **Components:** soft-radius cards, quiet shadows, pill filters and badges, underlined editorial links, tactile primary buttons, slim icons, and subtle grain only if it does not hurt performance.
- **Motion:** restrained reveal and hover motion that supports hierarchy. Product cards may lift slightly, image hotspots may pulse once, and cart feedback should be obvious. Respect `prefers-reduced-motion`.

### Voice

Warm, confident, clear, practical, and human. Use short benefit-led headings and specific supporting copy. Avoid exaggerated marketing language, robotic filler, and keyword stuffing.

## Recommended Technical Direction

Build with Next.js App Router, TypeScript, and Tailwind CSS, using server components by default and small client components only for interactions. Use a typed commerce data layer so the frontend can later connect to WooCommerce REST/Store API without rewriting UI components.

- If WooCommerce credentials/API access are supplied, connect to live products, categories, inventory, and cart/checkout.
- If they are not supplied, create a complete typed local catalogue snapshot from the current site and implement a genuinely interactive demo cart/wishlist using persistent client state. Keep the integration boundary explicit and never pretend a payment was processed.
- Store all images locally under `public/images/` and reference them from structured data. Do not hotlink at runtime unless unavoidable.
- Use accessible primitives, semantic HTML, and custom design tokens rather than a generic template appearance.
- Keep secrets server-side. Do not expose API keys or personal data to the browser.
- Organise the project clearly (`app/`, `components/`, `lib/`, `public/images/`, `docs/`, `reference/`) and include a README with run instructions.

## Information Architecture

Preserve existing public URLs or add redirects so no existing link breaks. Required experiences:

1. `/` — Home: The Good Living Home.
2. `/shop/` — Full catalogue with filters, sorting, search, pagination, and quick actions.
3. `/product-category/[slug]/` — Category/collection listing pages.
4. `/product/[slug]/` — Full product detail pages.
5. `/about-us/` — Brand story.
6. `/forms/` — Support hub (“Happy to help! Please choose your query from the list below.”). Link `/support/` to this hub if branding it as Support.
7. `/contact-us/` — Contact form and store details.
8. `/complaint-form/` — Complaint submission.
9. `/warranty-registration/` — Warranty registration.
10. `/extended-warranty/` — Extended warranty application.
11. `/policies/`, `/privacy-policy/`, `/terms-and-conditions/` — Policy pages using the existing policy content.
12. `/cart/` — Cart page plus globally accessible mini-cart drawer.
13. Search overlay/results and a designed empty state.
14. Wishlist and a 404 page.

## Homepage Structure

Design the homepage as a complete narrative, not a stack of disconnected blocks:

1. **Utility announcement bar:** Configurable and truthful messages such as 1-year warranty, 365-day support, and secure shopping. Do not display delivery or payment claims unless verified.
2. **Sticky header:** GoodsCity logo; Home; Shop with a clean category mega-menu; About Us; Support & Care dropdown; search; wishlist; cart with live item count. On mobile use a full-screen accessible menu and keep search/cart easy to reach.
3. **Editorial hero:** Large, warm home-inspired composition created from existing high-resolution product composites. Headline: **“Bring Great Things Home.”** Supporting copy: “Thoughtfully designed home appliances that make everyday life simpler, easier, and more enjoyable for every age.” Primary CTA: **Shop the Collection**. Secondary CTA: **Find Your Everyday Essential**. Include a compact trust row for 1-year warranty, 365-day support, and suitable-for-all-ages design.
4. **Why GoodsCity strip:** Convert the existing four messages into refined icon/copy cards: Innovative Products; Seamless Daily Life; Suitable for All Ages; 365 Days Customer Support. Keep the original meaning and the existing icons if they hold up visually.
5. **Shop by Everyday Ritual:** A clear visual collection selector using curated mappings of real products, such as Cook & Nourish, Steam & Style, Clean & Refresh, Heat & Comfort, and Blend & Go. Each card must open a filtered collection and show the number of available products.
6. **Shop the Home:** A shoppable lifestyle scene built from current hero imagery with 3–4 product hotspots linked to real products. Each hotspot opens an accessible mini product card. On mobile, present the same products as a horizontal “Shop the Scene” carousel below the image instead of relying on hover.
7. **Featured/Best Sellers:** A responsive product grid with real images, concise names, sale price and original price where applicable, discount percentage, sale/out-of-stock badges, one quick-add action, wishlist, and quick view. Use “Best Sellers” only if backed by real sales data; otherwise use “Featured Products.”
8. **Product spotlight:** Give one flagship product, such as the 8-in-1 SmartCook Kettle Pro GC281 or Garment Steamer GC-0111, an editorial feature with a large gallery image, concise real features, price, and Add to Cart CTA. Allow users to switch between 2–3 spotlight products with tabs.
9. **Brand story teaser:** A visual collage and short excerpt from About Us, with the verified 40-year expertise, 10-year technology, and one-lakh-customer facts presented as refined proof points. CTA: **Our Story**.
10. **Support & Care:** “Here for you, 365 days a year.” Show 1-year warranty, spare-part help, product guidance, and lifetime support. Provide direct cards/links to Contact Us, Warranty Registration, Complaint Form, Extended Warranty, and WhatsApp.
11. **Bulk orders and return gifts:** A warm, practical callout for corporate gifting, return gifts, and bulk purchases, reusing existing services copy. Use a “Talk to Us” CTA linking to WhatsApp/contact, or a dedicated enquiry mini-form if a real submission endpoint exists.
12. **Customer proof:** Use only genuine, available GoodsCity reviews or ratings with a source. If none are supplied, omit the section rather than fabricating testimonials.
13. **Footer:** White GoodsCity signature logo, concise brand statement, store address, phone, email, navigation, policy links, social links, WhatsApp CTA, and copyright “DB Brands Private Limited.” Keep the floating WhatsApp support control, but make it non-intrusive.

## Ecommerce Experience Requirements

### Shop / Collection Listing

- Keep the existing welcome line: “Thank you for choosing us! Bring great things home.”
- Show category and curated-collection navigation, active filter chips, price filter (within the real ₹590–₹9,000 range), available tags/topics, sorting, and clear/reset.
- Preserve grid/list choices if useful, with a polished mobile filter drawer. Sync filters and sort with URL parameters where practical.
- Product cards need consistent image ratios, accessible names, price/sale price, discount, stock status, quick view, wishlist, and fast add to cart. Long keyword-heavy names must use clean display names with full facts available on the product page.
- Implement loading skeletons, empty results, error handling, and pagination or load-more without losing filters. Keep every current product reachable.

### Product Detail Page

- Gallery with thumbnail rail, swipe on mobile, zoom/lightbox, and automatic alt text based on the product name and image number.
- Sticky buy box: clean product name, SKU/code where present, sale and original price, savings, stock status, short description from the existing content, quantity stepper, Add to Cart, optional Buy Now, wishlist, WhatsApp enquiry, and compact warranty/support reassurances.
- Tabs or accordions for Description, What’s in the Box, Specifications/Features, Warranty/Support, and Policies. Extract existing facts accurately; do not invent missing specifications.
- Related products and “Complete the Home” recommendations based on real products/categories.
- Product structured data and shareable metadata.

### Cart, Search, and Checkout Path

- Global slide-over mini-cart with product thumbnail, name, unit price, quantity controls, remove, subtotal, checkout CTA, and empty state.
- Cart page with totals, shipping information only when configured, and a clear return-to-shop action.
- Header search with instant suggestions across names, SKUs, and categories.
- Wishlist persisted locally or via account when available.
- Connect checkout to the existing WooCommerce flow/API when credentials are provided. Otherwise stop at a clearly labelled demo checkout boundary—no fake payment success.

## About, Support, and Form Features

### About Us

Turn the existing About Us content into a polished editorial page. Include the GoodsCity introduction, 40-year/10-year expertise story, one-lakh-customer milestone, mission, product-quality/support promise, return-gift and bulk-order service, social links, and CTAs to Shop and Support. Use real product/detail photography and keep the copy faithful to the source.

### Contact Us

- Preserve fields: **Your Name, Your Email, Your Message**.
- Present a welcoming two-column layout with the form beside a store locator card containing the full address, map link, phone, and email.
- Show inline validation, a privacy note, and clear success/error states when a real endpoint is connected.

### Support Hub at `/forms/`

Use the existing heading and introduction, then create three highly scannable support cards: Complaint Form, Warranty Registration, and Extended Warranty. Add a fourth Contact Us card for general questions. Clearly explain who each form is for before users click.

### Complaint Form

Preserve all existing fields and requirements:

- Full Name; Phone Number (10 digits); Email; Address; City; State/Province
- Product Name dropdown populated from the real catalogue
- Place of Purchase dropdown
- Date of Purchase
- Your Complaint
- Invoice Copy upload
- Order ID / Invoice Number

Add clear file-type and size guidance, accessible error messages, a review step or concise summary if useful, and a confirmation state with reference ID when backend support exists.

### Warranty Registration

Preserve: Full Name; Phone Number (10 digits); Email; Product Name; Place of Purchase; Order ID/Invoice Number; Invoice Copy upload; Product Serial Number. Explain the 1-year warranty briefly and show what happens after submission.

### Extended Warranty

Preserve the offer headline “1 year is not enough? How about 6 more months?” and eligibility rule: the customer must have purchased at least two GoodsCity products. Preserve: Full Name; Phone Number (10 digits); Email; Product Name; Place of Purchase; first product’s Order ID/Invoice Number; second product’s Order ID/Invoice Number; Invoice Copy upload; Product Serial Number; screenshot upload showing the additional GoodsCity purchase. Make requirements and the 6-month benefit easy to scan.

### Form System

- Build reusable form primitives with labels, hints, required indicators, validation, file upload previews, keyboard support, and accessible error/success messaging.
- Use realistic loading and error states. If no backend/form endpoint is connected yet, do not display a misleading success message; show the configured state or connect to a server action placeholder.
- Add spam/rate-limit and secure upload considerations in the implementation notes.
- Respect privacy: collect only what the existing forms require and link to the privacy policy.

## Policies

Reuse existing Privacy Policy and Terms & Conditions content and keep `/policies/` as a clean policy hub. Do not rewrite legal meaning or invent shipping/refund terms.

## Accessibility, Responsive Design, and Performance

- Mobile-first from 360px through wide desktop; test at 390px, 768px, 1024px, and 1440px.
- No horizontal overflow. Mobile navigation, filters, gallery, cart, forms, and tables must remain fully usable with touch.
- Meet WCAG 2.2 AA: semantic landmarks and heading order, visible focus, keyboard navigation, skip link, labelled controls, 44px touch targets, strong contrast, clear errors, descriptive alt text, and reduced-motion support.
- Use `next/image` or equivalent responsive image sizing, modern WebP/AVIF output, explicit dimensions, below-the-fold lazy loading, and priority loading only for the hero.
- Avoid heavy carousels, unused libraries, giant icon packs, and scroll-jacking. Target strong Core Web Vitals.
- Add page titles, descriptions, canonical URLs, Open Graph images, breadcrumb schema, Product JSON-LD, and clean semantic content.

## Deliverables and Acceptance Criteria

Deliver a complete working website in `/Users/admin/Downloads/goodscity`, not only a proposal. The finished result must include:

- A unique, cohesive “Good Living Home” visual system and responsive home page.
- A complete product catalogue with all reusable imagery, cleaned content, categories, search, filters, product detail pages, cart, wishlist, and clear commerce integration boundaries.
- Fully designed and routed About Us, Contact Us, Support/Forms, Complaint Form, Warranty Registration, Extended Warranty, Policies, cart, empty, and error states.
- All existing facts, contact details, product codes, prices, support promises, and form fields accurately represented.
- A source-of-truth inventory in `docs/` covering products, image assets and provenance, pages, form fields, and any items requiring confirmation.
- A README with setup, run, and test instructions.
- No broken links, clipped text, overlapping elements, console errors, inaccessible controls, fake testimonials, fake form submissions, or invented product claims.

Before finishing, review the site as a creative director and a customer: the story must feel unmistakably GoodsCity, every product must be easy to find and buy, and support must feel visible, human, and trustworthy.
