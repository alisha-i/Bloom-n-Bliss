# 🌸 Bloom & Bliss — Luxury Floral Boutique E-Commerce Website
### Master Design & Development Brief (Frontend-Only)

---

## 1. Project Overview

**Project Name:** Bloom & Bliss
**Category:** Luxury Floral Boutique E-Commerce (Frontend Prototype)
**Objective:** Design and develop a fully responsive, premium, animation-rich florist e-commerce website that feels like a high-end lifestyle brand — closer to a luxury fashion or fine-jewelry storefront than a typical flower shop. Every screen should communicate craftsmanship, emotion, and elegance, not just sell a product.

**Tech Stack (Strict):**
- HTML5 (semantic, accessible markup)
- CSS3 (custom properties / CSS variables for theming)
- Bootstrap 5 (grid, components, utilities)
- Font Awesome (iconography)
- Vanilla JavaScript (UI interactivity only — no backend, no frameworks, no build tools required)

**Scope Boundary:** This is a static, frontend-only prototype. No server, no database, no real payment processing, no authentication logic — all "account," "cart," and "checkout" flows are UI simulations only.

---

## 2. Brand & Design Language

The visual identity should evoke the feeling of unwrapping a hand-tied bouquet from a couture florist — soft, warm, unhurried, and detail-obsessed.

### 2.1 Color System

| Role | Color | Hex |
|---|---|---|
| Base / Background | White | `#FFFFFF` |
| Primary Accent | Blush Pink | `#FADADD` |
| Secondary Accent | Soft Pink | `#F8D7E3` |
| Warm Background | Cream | `#FFF8F4` |
| Neutral Background | Beige | `#F5EDE6` |
| Signature Accent | Rose Gold | `#D8A7B1` |

All colors should be implemented as CSS custom properties (e.g., `--color-blush`, `--color-rose-gold`) so the palette is centrally themeable. Maintain a **minimum 4.5:1 text contrast ratio** against backgrounds for accessibility compliance, even within a pastel palette — darken body text to a warm charcoal (e.g., `#3A2E2E`) rather than pure black, and reserve rose gold for accents, not body copy.

### 2.2 Typography

- **Headings:** Playfair Display — used for emotional weight and editorial elegance (H1–H3 only)
- **Body & UI:** Poppins — used for readability across paragraphs, labels, and buttons
- Establish a clear **type scale** (e.g., 48/36/28/20/16/14px) with consistent line-height and letter-spacing so the hierarchy feels intentional, not accidental
- Avoid more than two font families total; weight variation (300/400/600) should carry the rest of the hierarchy

### 2.3 Visual Principles

- Generous white space — let sections breathe; avoid dense, cluttered grids
- Rounded corners (12–24px radius) on cards, buttons, and containers
- Soft, diffused shadows (never harsh drop shadows) to suggest depth without weight
- Glassmorphism used sparingly — sticky navbar, modals, and floating badges only
- Consistent 8px spacing rhythm across margins/padding for visual discipline
- Imagery should feel editorial: soft natural light, shallow depth of field, real texture (ribbon, kraft paper, petals)

---

## 3. Site Architecture

```
Home → Shop → Product Detail → Cart → Wishlist → About → Contact
```

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Brand story, hero, categories, best sellers, occasions |
| Shop | `shop.html` | Filterable/sortable product catalog |
| Product Detail | `product.html` | Single product deep-dive with gallery and add-ons |
| Cart | `cart.html` | Order review, coupon, subtotal/total |
| Wishlist | `wishlist.html` | Saved items grid |
| About | `about.html` | Brand story, craftsmanship, team/values |
| Contact | `contact.html` | Store info, map, contact form |

---

## 4. Page & Section Specifications

Each section below should be treated as its own component with defined **purpose, content, layout behavior, and motion**.

### 4.1 Sticky Navigation
- **Behavior:** Transparent/overlaid on hero at load → transitions to white background with soft shadow on scroll (smooth, not abrupt — use a CSS transition, ~300ms ease)
- **Left:** Logo wordmark "Bloom & Bliss"
- **Center/Left-of-center:** Home · Shop · Collections · Occasions · About · Contact
- **Right:** Search, Wishlist (with item-count badge), Cart (with item-count badge), User Profile
- **Interaction:** Underline-on-hover animation for nav links; mobile breakpoint collapses to an off-canvas or hamburger menu with the same icon set

### 4.2 Hero Section
- **Layout:** Split hero — copy left, large bouquet image right (stacks vertically on mobile, image first or copy first per design call)
- **Copy:**
  - Eyebrow: "Welcome to Bloom & Bliss"
  - H1: *Every Occasion, Beautifully Yours*
  - Subtitle: *Premium flowers and thoughtful gifts crafted with love.*
  - Primary CTA: "Shop Collection" (solid, rose-gold)
  - Secondary CTA: "Explore Gifts" (outline/ghost)
- **Background:** Cream base with a subtle repeating floral line-art pattern at low opacity
- **Motion:** Staggered fade/slide-in for eyebrow → heading → subtitle → buttons on load; slow, continuous vertical float on the bouquet image; drifting petal particles (CSS-only, lightweight — cap at 8–12 particles to protect performance)

### 4.3 Feature / Trust Bar
Four cards directly beneath the hero, each with icon, micro-headline, and one-line supporting text:
1. Fresh Flowers — sourced daily
2. Same-Day Delivery — order before 2 PM
3. Handcrafted With Love — every arrangement, hand-tied
4. Secure Payments — encrypted checkout

Icons should have a subtle bounce or scale-up on hover; cards lift 4–6px with shadow deepening.

### 4.4 Shop by Category
- Circular, image-based category cards: Roses, Tulips, Lilies, Orchids, Sunflowers, Mixed Bouquets, Gift Hampers, Luxury Collection
- **Hover:** lift + shadow + subtle image zoom (scale 1.05–1.1, clipped by the circular mask, transition ~250ms)
- Horizontally scrollable row on mobile with snap-scroll

### 4.5 Best Sellers
- Responsive Bootstrap product grid (4-col desktop / 2-col tablet / 1–2-col mobile)
- Each card: image, name, price, star rating, "Quick View" (Bootstrap modal), wishlist heart icon, "Add to Cart" button
- Sample products: Pink Elegance Bouquet, Red Romance, White Lily Basket, Sunflower Sunshine, Spring Blossom, Luxury Rose Box, Orchid Dream, Pastel Garden
- **Hover:** image zoom, card elevation, Add-to-Cart button reveal/slide-up
- Optional filter tabs: Best Sellers / New Arrivals / Special Offers

### 4.6 Occasion Collection
Full-width banner cards with background image + gradient overlay + CTA button, one per occasion: Birthday, Anniversary, Wedding, Congratulations, Mother's Day, Valentine's Day, Thank You, Just Because. Zoom-on-hover for the background image (contained via `overflow: hidden`).

### 4.7 Luxury Gift Collection
Bundled product cards pairing flowers with add-ons: Flowers + Chocolates, Flowers + Teddy Bear, Luxury Gift Box, Flowers + Perfume, Flowers + Cake, Flowers + Greeting Card. Emphasize premium packaging visuals and a slightly richer card treatment (thicker border, rose-gold accent line) to distinguish this tier from standard bouquets.

### 4.8 About Us
- Large editorial image + "Our Story" narrative copy
- Supporting feature grid: Fresh Daily, Premium Quality, Expert Florists, Handcrafted, Same-Day Delivery, 100% Happiness Guarantee
- Optional: animated counters (Happy Customers, Bouquets Delivered, Years of Experience) that count up on scroll into view

### 4.9 Testimonials
- Auto-sliding carousel (Bootstrap Carousel or lightweight vanilla JS)
- Each slide: customer photo, star rating, name, short review
- Pause on hover; visible/accessible prev-next controls and dot indicators

### 4.10 Instagram Gallery
- Responsive image grid (4–6 columns desktop, 2 columns mobile)
- Hover: zoom + dark overlay + Instagram icon + "@bloomandbliss" handle

### 4.11 Newsletter
- Full-width rose/blush card with soft floral background texture
- Heading: "Stay Bloomed"
- Email input + Subscribe button (inline on desktop, stacked on mobile)
- Client-side validation feedback (success/error state) via vanilla JS

### 4.12 Footer
Multi-column layout: Quick Links · Customer Service · Contact Info · Newsletter signup · Social icons · Payment method icons · Copyright line. Should visually anchor the site with a slightly deeper background tone (beige/cream) to separate from body content.

---

## 5. Interior Pages

### 5.1 Product Detail Page
- Image gallery with thumbnail strip (click-to-swap main image)
- Product title, price, star rating, short description
- Quantity selector (stepper)
- Add to Cart + Buy Now buttons (distinct visual weight — one solid, one outline)
- Expandable/tabbed sections: Description, Flower Meaning, Delivery Information
- Gift add-ons as selectable chips/checkboxes: Greeting Card, Chocolate, Teddy Bear, Luxury Wrapping
- Related Products carousel/grid at the bottom

### 5.2 Cart Page
- Responsive Bootstrap table (collapses to stacked cards on mobile — no horizontal scroll)
- Columns: Product, Quantity, Price, Subtotal
- Coupon code input with apply/remove state
- Cart summary panel: subtotal, discount, total
- "Proceed to Checkout" CTA (UI only — no real checkout flow required)

### 5.3 Wishlist Page
- Responsive product grid with "Move to Cart" and "Remove" actions per item
- Empty-state illustration/message when wishlist is empty

### 5.4 User Account (UI Only)
- Profile summary card
- Tabbed or sidebar navigation: Orders, Addresses, Wishlist, Logout
- All static/mock data — no backend required

### 5.5 Contact Page
- Two-column layout: contact form (left) + store info/map (right)
- Google Map placeholder (static embed or styled placeholder block)
- Store address, working hours, phone/email, social icons
- Basic client-side form validation (required fields, email format)

---

## 6. Motion & Interaction System

Define these as reusable CSS animation classes rather than one-off effects, so motion stays consistent site-wide:

| Animation | Used For |
|---|---|
| Fade In / Slide Up | Section entrances, scroll-reveal |
| Scale | Card hover, modal open |
| Floating | Hero bouquet, petals, decorative elements |
| Hover Lift | Cards, buttons |
| Button Ripple | Primary CTA clicks |
| Image Zoom | Product/category card hovers |
| Glass Hover | Navbar, modals |
| Navbar Transition | Scroll-triggered background/shadow change |
| Icon Bounce | Feature bar, wishlist heart |
| Scroll Progress Bar | Top-of-page reading indicator |
| Back-to-Top | Reappears after scroll threshold, blooming-flower icon |
| Preloader | Blooming-flower loading animation on first paint |

**Principle:** Motion should support the "unhurried luxury" feeling — favor `ease-out`/`cubic-bezier` easing over linear, keep durations in the 200–400ms range for micro-interactions and 500–800ms for section reveals, and always respect `prefers-reduced-motion` for accessibility.

---

## 7. Responsiveness & Accessibility

- Bootstrap 5 grid across all breakpoints (mobile / tablet / desktop) — no horizontal scrolling at any width
- Touch targets ≥44px on mobile for all interactive elements
- Semantic HTML throughout (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`, proper heading hierarchy)
- All images include descriptive `alt` text
- Sufficient color contrast maintained even within the pastel palette (see §2.1)
- Keyboard-navigable menus, modals, and carousels; visible focus states
- `prefers-reduced-motion` fallback disables non-essential animation

---

## 8. Performance & Code Quality Standards

- Optimize and lazy-load images (`loading="lazy"`) below the fold
- Keep floating-petal/particle effects lightweight (CSS-only where possible) to avoid jank on lower-end devices
- Split CSS logically: `style.css` (core), `animations.css` (motion), `responsive.css` (breakpoints)
- Consistent naming convention (BEM or similar) for CSS classes to keep the codebase maintainable
- Avoid inline styles except for dynamic JS-driven values
- Target Lighthouse scores of 90+ for Performance, Accessibility, and Best Practices on the home page

---

## 9. Folder Structure

```
Bloom-Bliss/
│
├── index.html
├── shop.html
├── product.html
├── cart.html
├── wishlist.html
├── about.html
├── contact.html
│
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
│
├── js/
│   └── script.js
│
├── images/
│   ├── hero/
│   ├── products/
│   ├── categories/
│   ├── gallery/
│   ├── icons/
│   └── logo/
│
└── README.md
```

`README.md` should document: setup instructions (just opening `index.html` — no build step), folder overview, and a short note on the design system (colors, fonts, spacing) for future editors.

---

## 10. Bonus / Stretch Features

- Elegant preloader with blooming-flower animation
- Floating petals across the hero
- Scroll-reveal animation on every section
- Sticky navbar with color transition
- Wishlist heart "pop" animation on click
- Animated counters on the About section
- "Deal of the Week" promotional banner
- "New Arrival" / "Best Seller" badges on product cards
- Quick View modal (Bootstrap Modal) on product cards
- Scroll progress indicator
- Back-to-top button with blooming-flower icon

---

## 11. Acceptance Criteria (Definition of Done)

A page/section is considered complete when it:
1. Matches the color, typography, and spacing system defined in §2
2. Is fully responsive with no horizontal scroll at any standard breakpoint
3. Includes the specified hover/scroll animations without noticeable jank
4. Passes a basic accessibility check (contrast, alt text, keyboard nav, focus states)
5. Uses only the approved tech stack (HTML5, CSS3, Bootstrap 5, Font Awesome, vanilla JS)
6. Is organized per the folder structure in §9
