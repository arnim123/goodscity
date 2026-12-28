# GoodsCity UI Inventory

Prototype: **The Good Living Home**  
Location: `/Users/admin/Downloads/goodscity`  
Scope: front-end UI only, with local state and mock catalogue data.

## 1. Screen and route inventory

| Route | Screen | Key content and interactions |
|---|---|---|
| `/` | Home | Announcement strip; sticky header, Shop/Support menus and search; shopping hero with search and featured-product buy card; promise rail; five compact ritual tiles; eight featured products; in-stock savings shelf; switchable spotlight; Shop the Home product edit; compact Why GoodsCity and About sections; Support & Care; bulk orders/return gifts; footer; floating help |
| `/shop/` | Shop All | Compact retail header with live catalogue count, lowest price, in-stock count and current maximum saving; intro copy “Thank you for choosing us! Bring great things home.”; collection pills; sidebar or mobile filter drawer; catalogue search; sort; view toggle; active chips; reset; loading skeletons; product cards; load-more; empty state |
| `/search/?q=[term]` | Search results | Live query updates, featured suggestions when blank, result grid, no-match state, clear search, links back to Shop |
| `/product-category/[slug]/` | Curated collection | Five collection routes using the compact retail header with collection-scoped catalogue facts and the same filterable shop UI |
| `/product/[slug]/` | Product detail | 22 product routes; breadcrumbs; gallery/thumbnails; zoom/swipe cue; lightbox; product code, price, savings and stock; up to three verified key features; quantity stepper; Add to Cart; labelled wishlist control; WhatsApp enquiry; warranty strip; sticky mobile purchase bar; four information tabs; four related products |
| `/about-us/` | About Us | Brand story, 40/10/one-lakh proof points, mission, product/visual collage, support and service links, social channels and CTAs |
| `/forms/` | Support & Care hub | “Happy to help! Please choose your query from the list below.”; cards for Complaint, Warranty Registration, Extended Warranty and Contact Us; direct contact channels |
| `/support/` | Support alias | Renders the same Support & Care hub as `/forms/` |
| `/contact-us/` | Contact | Contact form, prototype notice, phone/WhatsApp/email, Pune address, map link and support links; supports `?subject=` prefill for bulk/return-gift enquiries |
| `/complaint-form/` | Complaint | Product complaint form with three numbered sections, validation, optional invoice dropzone and preview state |
| `/warranty-registration/` | Warranty Registration | Registration form with details, product/purchase and invoice upload sections; validation and preview state |
| `/extended-warranty/` | Extended Warranty | “1 year is not enough? How about 6 more months?”; two-purchase eligibility explanation; extended form and preview state |
| `/policies/` | Policy hub | Replacement Policy, Shipping Policy, Privacy Policy and Terms & Conditions cards; sidebar contents; full Replacement and Shipping text on the hub |
| `/privacy-policy/` | Privacy Policy | Eight-section reading layout with contents sidebar, source notes and policy navigation |
| `/terms-and-conditions/` | Terms & Conditions | Nine-section reading layout with contents sidebar and policy navigation |
| `/cart/` | Cart | Empty state or line items, thumbnails, quantity steppers, remove, subtotal, original price, savings, total, checkout placeholder and continue-shopping link |
| `/wishlist/` | Wishlist | Empty state or product-card grid for locally saved items |
| Any unknown path | 404 | Designed “This page has wandered off” screen with Home and Shop actions |

Overlays and shared UI: cart drawer, mobile menu drawer, filter drawer, search overlay, quick-view modal, gallery lightbox, checkout placeholder modal, floating WhatsApp help panel, toast region and skip link.

## 2. Homepage anatomy

1. **Announcement bar:** 1-Year Warranty, 365 Days of Customer Support and thoughtfully designed for every age.
2. **Sticky header:** colour GoodsCity signature, Home, Shop mega-menu, About Us, Support & Care menu, labelled search control, wishlist count, cart count and mobile menu.
3. **Commerce hero:** “Bring Great Things Home.”; shopping-focused copy; working collection search form; “Shop the Collection” and “Shop by Category” actions; three trust points; featured SmartCook Kettle Pro GC281 buy card with live catalogue price, saving, Add to Cart and details links; Shop all 22 pieces shortcut; featured and secondary products sit in crisp white gallery cards on a soft sage panel rather than a brown multiply treatment.
4. **Shopping-promise rail:** compact strip for 1-year warranty, 365 days support, spare-part assistance and product guidance.
5. **Shop by Everyday Ritual:** five compact category tiles for Steam & Style, Cook & Nourish, Blend & Go, Clean & Refresh and Heat & Comfort, each showing a clean white product image panel, product count and the lowest current catalog price; horizontal snap carousel on mobile.
6. **The Good Living Edit:** eight featured product cards placed immediately after categories. Every card shows badge/wishlist, category, SKU, name, current and original prices, savings, stock state, persistent Add to Cart button and Quick view button.
7. **The Price Edit:** four in-stock products with the largest percentage saving, calculated locally from listed sale and compare-at prices; shows the current maximum saving without a time-limited claim.
8. **Product spotlight:** switches among SmartCook Kettle Pro GC281, Garment Steamer GC-0111 and 3-in-1 Garment Steamer GC271 with features, price, saving, Add to Cart and product link.
9. **Shop the Home:** four-card product edit on a soft sage shell, each tile showing a clean white product image, category, name, current/original price, saving, direct product link and Quick view action; two-column grid on tablet and mobile so all four products remain visible.
10. **Why GoodsCity:** compact four-item section for Innovative Products, Seamless Daily Life, Suitable for All Ages and 365 Days Customer Support.
11. **About teaser:** product collage, brand excerpt, 40 years / 10 years / one-lakh-customer proof points and “Our Story”.
12. **Support & Care:** warranty/support promise and links to Warranty Registration, Complaint, Extended Warranty and Contact Us, plus WhatsApp.
13. **Return gifts & bulk orders:** service message and “Talk to Us” contact prefill.
14. **Testimonials:** intentionally omitted; no verified supplied reviews or ratings were available.
15. **Footer:** white signature mark, brand summary, address, phone, email, navigation, policy links, social links, WhatsApp and DB Brands copyright.

## 3. Catalogue data

The catalogue lives in `assets/js/data.js` under `window.GS_DATA`. It has typed-shape objects for collections, products and policy content.

### Collections

| Slug | Customer-facing name | Kicker | Products |
|---|---|---|---:|
| `steam-style` | Steam & Style | Grooming, simplified | 7 |
| `cook-nourish` | Cook & Nourish | From first chai to dinner | 4 |
| `blend-go` | Blend & Go | Fresh at home, ready to go | 5 |
| `clean-refresh` | Clean & Refresh | Less effort, more shine | 3 |
| `heat-comfort` | Heat & Comfort | A little more warmth | 3 |
| **Total** |  |  | **22** |

Every product is mapped to one collection. “Uncategorized” is not shown anywhere in customer-facing navigation.

### Source taxonomy mapping

The store taxonomy is retained as product metadata and as the shop’s **Department** filter where useful:

| Source category | Products | Treatment |
|---|---:|---|
| Home Appliances | 14 | Visible Department filter |
| Kitchen Appliances | 3 | Visible Department filter |
| Portable Juicer | 3 | Visible Department filter |
| Cookware & Dining | 1 | Visible Department filter |
| Health & Wellness | 1 | Visible Department filter |
| Cosmetics | 0 | Hidden because there are no mapped products |
| Uncategorized | 0 | Removed from visible navigation |

### Product catalogue

Prices are in INR. “Original” is the source compare-at price. Stock reflects the visible source state at capture time.

| SKU | Concise display name | Collection | Department | Price | Original | Stock | Images | Product slug |
|---|---|---|---|---:|---:|---|---:|---|
| GC-0111 | Garment Steamer | Steam & Style | Home Appliances | ₹2,499 | ₹4,500 | In stock | 8 (+ card) | `garment-steamer-gc-0111` |
| GC-161 | Garment Steamer GC-161 | Steam & Style | Home Appliances | ₹2,699 | ₹5,500 | In stock | 1 | `garment-steamer-gc-161` |
| GC271 | 3-in-1 Garment Steamer | Steam & Style | Home Appliances | ₹3,199 | ₹5,500 | In stock | 1 | `3-in-1-garment-steamer-gc271` |
| GC-281 | SmartCook Kettle Pro | Cook & Nourish | Kitchen Appliances | ₹4,999 | ₹6,999 | In stock | 8 (+ card) | `smartcook-kettle-pro-gc281` |
| GC221 | 9-in-1 Spin Scrubber | Clean & Refresh | Home Appliances | ₹2,199 | ₹4,200 | In stock | 1 | `9-in-1-electric-spin-scrubber-gc221` |
| GC251 | Portable Blender | Blend & Go | Portable Juicer | ₹1,499 | ₹2,200 | Out of stock | 1 | `portable-blender-gc251` |
| GC241 | Cordless Handheld Vacuum | Clean & Refresh | Home Appliances | ₹2,699 | ₹6,400 | In stock | 1 | `cordless-handheld-vacuum-gc241` |
| Multi Cook Kettle | Electric Multi Cook Kettle | Cook & Nourish | Cookware & Dining | ₹2,199 | ₹3,200 | In stock | 1 | `electric-multi-cook-kettle-1-2l` |
| GC-231 | Ultra Flexi Spin Scrubber | Clean & Refresh | Home Appliances | ₹2,699 | ₹5,800 | In stock | 1 | `ultra-flexi-spin-scrubber-gc231` |
| GC301 | Foldable Steamer Hanger | Steam & Style | Home Appliances | ₹1,499 | ₹3,200 | In stock | 1 | `foldable-garment-steamer-hanger-gc301` |
| GC201 | 3-in-1 Electric Kettle | Cook & Nourish | Kitchen Appliances | ₹1,399 | ₹2,200 | In stock | 1 | `3-in-1-electric-kettle-gc201` |
| GC211 | Portable Electric Kettle | Blend & Go | Home Appliances | ₹2,399 | ₹3,200 | In stock | 1 | `portable-electric-kettle-gc211` |
| GC261 | Portable Food Chopper | Cook & Nourish | Kitchen Appliances | ₹1,299 | ₹2,200 | Out of stock | 1 | `portable-food-chopper-gc261` |
| 2000W Room Heater | 2000W Room Heater | Heat & Comfort | Home Appliances | ₹5,999 | ₹8,000 | In stock | 1 | `room-heater-2000w` |
| 2900W Room Heater | 2900W Room Heater | Heat & Comfort | Home Appliances | ₹8,999 | ₹14,000 | In stock | 1 | `room-heater-2900w` |
| GC-291 | Handheld Steam Iron | Steam & Style | Home Appliances | ₹2,899 | ₹4,500 | In stock | 1 | `handheld-steam-iron-gc291` |
| GC-121 | Luggage Weighing Scale | Blend & Go | Health & Wellness | ₹599 | ₹2,700 | Out of stock | 1 | `luggage-weighing-scale-gc121` |
| GC-151 | Room Heater GC-151 | Heat & Comfort | Home Appliances | ₹2,499 | ₹4,200 | In stock | 1 | `room-heater-gc151` |
| GC-131 | Standing Garment Steamer | Steam & Style | Home Appliances | ₹5,499 | ₹9,000 | In stock | 1 | `standing-garment-steamer-gc131` |
| GC-181 | Standing Steamer GC-181 | Steam & Style | Home Appliances | ₹7,499 | ₹10,500 | In stock | 1 | `standing-garment-steamer-gc181` |
| GC-141 | USB Blender GC-141 | Blend & Go | Portable Juicer | ₹2,399 | ₹4,000 | In stock | 1 | `usb-rechargeable-blender-gc141` |
| GC-171 | USB Blender GC-171 | Blend & Go | Portable Juicer | ₹2,499 | ₹4,500 | In stock | 1 | `usb-rechargeable-blender-gc171` |

### Product data rules

- Each product includes ID, slug, code/SKU, full source-style name, concise `shortName`, collection, store category, sale price, original price, stock, short description, description and feature/specification arrays.
- Full titles are retained on product detail pages; card/navigation titles use the concise display name.
- `GC-0111` is the only product with a verified source packing list (`inBox`, 5 items). Every other product shows an honest prototype note in “What’s in the Box” and directs the visitor to WhatsApp support.
- All 22 products have feature and specification content for the UI. Some lower-volume products retain only source-safe details; confirm full specifications against current product records before production.
- Editor badges “Everyday icon”, “Good living edit” and “Warm favourite” are editorial labels in the prototype, not sales-rank or rating claims. No “Best Sellers” ranking is shown.
- There are no reviews, star ratings, sales counts, certifications or unsupported statistics in the catalogue.

### Working shop filters and sorting

- Collection, department, stock-only, maximum price, and derived “Good for” tags: portable/travel, USB/rechargeable, everyday, kitchen, garment care, cleaning, warmth and gifting.
- Sort modes: Featured, Price low–high, Price high–low, Biggest saving and Name A–Z.
- Query matches product name, short name, SKU, collection, category, descriptions, features and specs.
- Load-more reveals eight cards at a time after a short local skeleton state.
- Active chips can remove individual filters; Reset clears them.
- The shop and collection headers calculate piece count, starting price, in-stock count and maximum current saving directly from the local catalogue.
- `?q=` on `/search/` drives a separate result page, with overlay and dedicated search kept in sync.

## 4. Product detail structure

1. Breadcrumb: Home → Shop → Collection → Product.
2. Gallery: 8-image galleries for `GC-0111` and `GC-281`; single image for other products. Thumbnail strip, previous/next controls, zoom/swipe cue and lightbox.
3. Sticky desktop buy box: collection, product code, concise name, price, original price, saving, stock state, brief description, up to three verified feature highlights, quantity stepper, Add to Cart, labelled Wishlist/Saved control, warranty/support/spares points, WhatsApp enquiry and Support & Care link.
4. Mobile purchase bar: fixed price/saving summary and matching Add to Cart action; appears below 760px and respects the out-of-stock disabled state.
5. Tabs:
   - Description — product description and collection/code/warranty pills.
   - Specifications & Features — source-based feature list and specification table.
   - What’s in the Box — verified list for `GC-0111`, honest placeholder for the rest.
   - Warranty & Support — 1-year warranty, 365-day support, spare-part assistance and support links.
6. Complete the Home: up to four related products, prioritizing the same ritual then other featured items.

Add-to-cart opens the mini-cart and confirms through an accessible live toast. Out-of-stock products keep their detail page and wishlist/WhatsApp actions but disable purchase.

## 5. Support and form inventory

All four forms have numbered sections, required markers, helper text, inline errors, an error summary with focus movement and a labelled local preview state. Validation runs on blur, submit and as fields are corrected after a failed attempt.

Common rules: names need at least 2 characters; email needs a valid shape; phone must be exactly 10 digits; messages need at least 10 characters; purchase dates cannot be in the future; uploads allow PDF, JPG, PNG or WebP up to 5 MB.

### Contact — `/contact-us/`

| Field | Required | Notes |
|---|---|---|
| Your Name | Yes | Text/name autocomplete, minimum 2 characters |
| Your Email | Yes | Email validation |
| Your Message | Yes | Textarea, minimum 10 characters; may be prefilled from `?subject=` |

Alongside the form: full Pune address, Google Maps link, phone, email, WhatsApp and links to support resources.

Preview title: **“Message preview — not sent”**. Action: email GoodsCity using the visitor’s mail app.

### Complaint Form — `/complaint-form/`

| Section | Field | Required | Type / notes |
|---|---|---|---|
| Your details | Full Name | Yes | Name, minimum 2 characters |
|  | Phone Number | Yes | 10 digits |
|  | Email | Yes | Email validation |
|  | City | No | Text |
|  | Address | No | Full-width text |
|  | State / Province | No | Text |
|  | Order ID / Invoice Number | No | Text |
| Your purchase | Product Name | Yes | Datalist of all 22 GoodsCity products |
|  | Place of Purchase | Yes | Text |
|  | Date of Purchase | Yes | Date, not in the future |
| Tell us what happened | Your Complaint | Yes | Textarea, minimum 10 characters |
|  | Invoice Copy | No | Local upload preview; PDF/JPG/PNG/WebP, max 5 MB |

Preview title: **“Complaint preview — not submitted”**. No ticket is created. Action: continue on WhatsApp.

### Warranty Registration — `/warranty-registration/`

| Section | Field | Required | Type / notes |
|---|---|---|---|
| Your details | Full Name | Yes | Name, minimum 2 characters |
|  | Phone Number | Yes | 10 digits |
|  | Email | Yes | Email validation |
| Product & purchase | Product Name | Yes | GoodsCity product datalist |
|  | Place of Purchase | Yes | Text |
|  | Order ID / Invoice Number | Yes | Text |
|  | Serial Number | Yes | Text |
| Proof of purchase | Invoice Copy | Yes | Local upload preview; PDF/JPG/PNG/WebP, max 5 MB |

Preview title: **“Registration preview — not registered”**. No registration is stored. Action: contact support.

### Extended Warranty — `/extended-warranty/`

Headline: **“1 year is not enough? How about 6 more months?”**  
Stated eligibility: at least two GoodsCity purchases. The preview explains that eligibility has not been assessed.

| Section | Field | Required | Type / notes |
|---|---|---|---|
| Your details | Full Name | Yes | Name, minimum 2 characters |
|  | Phone Number | Yes | 10 digits |
|  | Email | Yes | Email validation |
| Product & two purchases | Product Name | Yes | GoodsCity product datalist |
|  | Place of Purchase | Yes | Text |
|  | First Order / Invoice Number | Yes | Text |
|  | Second Order / Invoice Number | Yes | Text |
|  | Serial Number | Yes | Text |
| Supporting documents | Invoice Copy | Yes | Local upload preview; PDF/JPG/PNG/WebP, max 5 MB |
|  | Screenshot of Additional Purchase | Yes | Local upload preview; PDF/JPG/PNG/WebP, max 5 MB |

Preview title: **“Extended warranty preview — not submitted”**. Eligibility is not evaluated and no application is created. Action: contact support.

## 6. Policy content inventory

Policy copy is stored in `assets/js/data.js` under `policies` and rendered with table-of-contents navigation.

| Policy / page | Source sections retained |
|---|---|
| Replacement Policy on `/policies/` | 7 source paragraphs covering damaged, defective or inaccurate products, notification, replacement process, exclusions and requirements |
| Shipping Policy on `/policies/` | 9 source paragraphs covering dispatch, timelines, addresses, delivery, confirmation and damage/shortage reporting |
| Privacy Policy on `/privacy-policy/` | Short Version; Full GoodsCity Privacy Policy; Personal information we collect; How do we use your personal information?; Sharing your personal information; Behavioural advertising; Do Not Track and data retention; Changes and contact |
| Terms & Conditions on `/terms-and-conditions/` | Overview; Third-party websites; Privacy; Product accuracy; Product pricing; Payment and delivery; Sale in India and intellectual property; Law, indemnification and termination; Cancellation policy |

### Content discrepancy to resolve before production

The source Privacy Policy lists **`help.goodscity@gmail.com`** as its contact address, while the rest of the site and this prototype use **`help@goodscity.in`**. Both the source statement and a visible source-content note are preserved in the Policy UI so the discrepancy is not hidden. GoodsCity must confirm the intended legal contact before launch.

The source Privacy Policy also mentions **Shopify** for the online store even though the current public site runs WooCommerce. This is preserved with a source-content note and should be corrected by GoodsCity when the policy is legally reviewed.

## 7. Local image asset inventory

Fifty local files live under `public/images/` (about 7.8 MB at handoff). Forty-seven are referenced by the app or HTML; three are retained source spares. All are GoodsCity brand, product, lifestyle or support assets—no third-party brand imagery and no AI-generated product images.

### Brand, icon and lifestyle assets — 12 files

| File | Dimensions | Use | Source / treatment |
|---|---|---|---|
| `brand/favicon.svg` | Vector | Browser favicon | Simplified SVG favicon built from the official GoodsCity “G” mark motif, using the prototype clay/ivory palette |
| `brand/logo-color.png` | 1538 × 1000 | Header and footer/support brand mark | GoodsCity signature mark; transparent processed PNG for the light header |
| `brand/logo-white.png` | 1357 × 1541 | Footer signature | Official `White-Signature-GoodsCity-04.png`, resized |
| `icons/support.png` | 512 × 512 | Unreferenced source spare | Official `helpdesk_15695071-4.png` from the homepage snapshot |
| `lifestyle/garment-steamer.png` | 1000 × 1000 | Steam & Style collection | `reference/.../final-300x300.png`, upscaled/exported for consistent collection art |
| `lifestyle/heater-glow.png` | 900 × 900 | Unreferenced source spare | Source GoodsCity heater visual (`Main-image.png`), resized |
| `lifestyle/juicer-set.png` | 1000 × 1000 | Bulk-order banner and About collage | `Main-Image-USB-rechargable-blender-300x300.jpg` from the shop snapshot, resized |
| `lifestyle/multicook-kettle.png` | 1000 × 1000 | Cook & Nourish collection and About teaser collage | `01-1-300x300.png` from the shop snapshot, resized |
| `lifestyle/portable-blender.png` | 900 × 900 | Blend & Go collection | `main-300x300.png` from the shop snapshot, resized |
| `lifestyle/standing-steamers.png` | 1000 × 1000 | About page hero and collage | `1-main-2-300x300.png` from the shop snapshot, resized |
| `lifestyle/steam-feature.jpg` | 1000 × 1000 | Unreferenced source spare | `71N8K772TUL._SL1000_.jpg` from the homepage snapshot |
| `lifestyle/warm-room.jpg` | 750 × 913 | Heat & Comfort collection | `3.jpg` from the homepage snapshot |

### Product assets — 229 files

All product assets below were rebuilt from the `photo web images` and `photo web images 2` folders (product-wise mapping). Card images are 600 × 600 centre-cropped JPEGs on white; gallery images are JPEGs up to 1400px. Manuals live in `docs/manuals/` and are surfaced on each product page in the buy box and the Warranty & Support tab.

| Product | Card image | Gallery images | Manual |
|---|---|---|---|
| GC-0111 (gc0111) | `gc0111.jpg` (600×600) | `gc0111-01.jpg` … `gc0111-11.jpg` (11) | — |
| GC-161 (gc161) | `gc161.jpg` (600×600) | `gc161-01.jpg` … `gc161-06.jpg` (6) | — |
| GC271 (gc271) | `gc271.jpg` (600×600) | `gc271-01.jpg` … `gc271-10.jpg` (10) | — |
| GC-281 (gc281) | `gc281.jpg` (600×600) | `gc281-01.jpg` … `gc281-10.jpg` (10) | `gc281-user-manual.pdf` (User Manual (PDF)) |
| GC221 (gc221) | `gc221.jpg` (600×600) | `gc221-01.jpg` … `gc221-11.jpg` (11) | `gc221-user-manual.pdf` (User Manual (PDF)) |
| GC251 (gc251) | `gc251.jpg` (600×600) | `gc251-01.jpg` … `gc251-09.jpg` (9) | `gc251-user-manual.pdf` (User Manual (PDF)) |
| GC241 (gc241) | `gc241.jpg` (600×600) | `gc241-01.jpg` … `gc241-09.jpg` (9) | `gc241-user-manual.pdf` (User Manual (PDF)) |
| Multi Cook Kettle (multicook) | `multicook.jpg` (600×600) | `multicook-01.jpg` … `multicook-09.jpg` (9) | `gc191-user-manual.pdf` (User Manual (PDF)) |
| GC-231 (gc231) | `gc231.jpg` (600×600) | `gc231-01.jpg` … `gc231-09.jpg` (9) | `gc231-user-manual.pdf` (User Manual (PDF)) |
| GC301 (gc301) | `gc301.jpg` (600×600) | `gc301-01.jpg` … `gc301-08.jpg` (8) | `gc301-installation-guide.jpg` (Installation Guide) |
| GC201 (gc201) | `gc201.jpg` (600×600) | `gc201-01.jpg` … `gc201-11.jpg` (11) | `gc201-user-manual.pdf` (User Manual (PDF)) |
| GC211 (gc211) | `gc211.jpg` (600×600) | `gc211-01.jpg` … `gc211-10.jpg` (10) | — |
| GC261 (gc261) | `gc261.jpg` (600×600) | `gc261-01.jpg` … `gc261-10.jpg` (10) | `gc261-user-manual.pdf` (User Manual (PDF)) |
| 2000W Room Heater (heater2000) | `heater2000.jpg` (600×600) | `heater2000-01.jpg` … `heater2000-12.jpg` (12) | `gc331-user-manual.pdf` (User Manual (PDF)) |
| 2900W Room Heater (heater2900) | `heater2900.jpg` (600×600) | `heater2900-01.jpg` … `heater2900-11.jpg` (11) | `gc341-user-manual.pdf` (User Manual (PDF)) |
| GC-291 (gc291) | `gc291.jpg` (600×600) | `gc291-01.jpg` … `gc291-11.jpg` (11) | — |
| GC-121 (gc121) | `gc121.jpg` (600×600) | `gc121-01.jpg` … `gc121-05.jpg` (5) | — |
| GC-151 (gc151) | `gc151.jpg` (600×600) | `gc151-01.jpg` … `gc151-08.jpg` (8) | — |
| GC-131 (gc131) | `gc131.jpg` (600×600) | `gc131-01.jpg` … `gc131-11.jpg` (11) | — |
| GC-181 (gc181) | `gc181.jpg` (600×600) | `gc181-01.jpg` … `gc181-07.jpg` (7) | — |
| GC-141 (gc141) | `gc141.jpg` (600×600) | `gc141-01.jpg` … `gc141-10.jpg` (10) | — |
| GC-171 (gc171) | `gc171.jpg` (600×600) | `gc171-01.jpg` … `gc171-09.jpg` (9) | — |

Total: 22 card images + 207 gallery images = 229 files. Card images are 600×600 JPEG crops centred on white; gallery images are up to 1400px JPEG. All were rebuilt from the two `photo web images` source folders.

### Asset handling and production notes

- Source snapshots are retained in `reference/` for provenance and future replacement; the app does not load assets from `/reference/`.
- Product galleries now use the new web-image masters; source folders remain untouched for provenance. `Real images/`, `Influencer video/`, `all product photo/`, packaging PDFs and videos were not wired into the site.
- User-manual PDFs were rasterised to 1800px pages and recompressed (total reduced from ~224MB to ~12MB) so they open quickly in-browser; gc301's installation guide is served as a JPG.
- Images use explicit `width`/`height` attributes, descriptive alt text where meaningful, `decoding="async"`, and `loading="lazy"` below the fold; the hero lead image uses `fetchpriority="high"`.
- The current source files are PNG/JPEG/SVG. A production build should also emit AVIF/WebP `srcset` variants from the verified masters.

## 8. Local-only interaction map

| Interaction | Current implementation | Persistent? |
|---|---|---|
| Navigate between clean URLs | History API + `resolveRoute()` | No |
| Open/close menus, drawers, overlays and modals | In-memory `state`, focus trap/restore and Escape handling | No |
| Search suggestions/results | Local filtering of `GS_DATA.products` | Query only in URL |
| Filter/sort/paginate shop | In-memory shop state and local array sorting | No |
| Quick view | Reads a local product by ID | No |
| Add/update/remove cart item | `state.cart`; quantity capped at 10 per line | `goodscity_ui_cart_v1` |
| Wishlist | `state.wishlist` | `goodscity_ui_wishlist_v1` |
| Checkout | Placeholder modal only | No |
| Product gallery/lightbox | Local image index | No |
| Mobile purchase bar | Reuses the current PDP quantity and local Add to Cart action | Cart only |
| Product tab selection | In-memory PDP state | No |
| Home spotlight | In-memory index | No |
| Form validation and error summary | Client-side field checks | No |
| Upload dropzone | Reads filename/type/size locally | No; file content is not stored |
| Form preview | In-memory DOM snapshot to support “Edit details” during the current tab session | No |
| Help panel | Opens local links to real contact channels | No chat data |
| Floating WhatsApp button | Opens local help panel; outbound WhatsApp link only on choice | No |

No `fetch`, `XMLHttpRequest`, WebSocket, `sendBeacon`, form POST, cookies, IndexedDB or external application API is used. `server.mjs` accepts GET/HEAD only and returns 405 for other methods.

## 9. Intentionally absent backend surfaces

- Customer accounts, login, addresses and order history
- WooCommerce or CMS integration
- Server-side catalogue, inventory, tax, delivery or coupon rules
- Payment gateway or checkout fields
- Order creation and confirmation emails
- Contact delivery, support ticket creation or warranty registration
- Extended-warranty eligibility evaluation
- File upload/storage
- Analytics, advertising pixels or CRM tracking
- Admin panel and fulfilment workflows

## 10. Review notes for launch

1. **Legal/content:** resolve the Privacy Policy email discrepancy and have GoodsCity approve all policy copy.
2. **Product facts:** verify dimensions, wattage/capacity claims, feature lists, prices, stock and packing lists against current master records before connecting a live catalogue.
3. **Imagery:** replace enlarged snapshot exports with highest-resolution GoodsCity masters and generate responsive AVIF/WebP variants.
4. **Accessibility:** complete a manual browser pass with keyboard, screen-reader smoke testing, zoom/reflow and reduced motion. The code includes the required semantics and focus handling, but a real assistive-technology review is still required for launch.
5. **Responsive QA:** visually test at 360, 390, 768, 1024 and 1440 px, especially long product names, drawers, form errors, policy tables of contents and sticky buy-box behaviour.
6. **Backend handoff:** replace the local catalogue, cart/wishlist and form-preview boundaries listed in the README rather than layering network calls directly inside view strings.
