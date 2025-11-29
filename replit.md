# DermaRokh - درمارخ

## Overview
DermaRokh is a vibrant Persian cosmetics e-commerce website inspired by Khanoumi, Rojashop, and Digikala. It features a "Barbiecore Meets Professional Beauty" aesthetic with RTL direction for Persian/Farsi users.

## Current State
Frontend prototype completed with all core components and functionality.

## Key Features
- **RTL Layout**: Complete right-to-left design for Persian users
- **Marketing Header**: Sticky header with promotional strip, search, and navigation
- **Story Circles**: Instagram-style brand highlights with gradient borders
- **Countdown Timer**: Animated sale countdown with scrolling promotional text
- **Hero Bento Grid**: Dynamic asymmetric grid showcasing featured products
- **Product Cards**: Rich cards with discounts, badges, ratings, and quick actions
- **Category Tabs**: Tabbed product navigation with multiple categories
- **Cart Sidebar**: Slide-in cart with quantity controls and promo code input
- **Quick View Modal**: Product detail popup with image gallery
- **Brand Showcase**: Grid of popular cosmetics brands
- **Footer**: Comprehensive footer with trust badges and newsletter

## Design System
- **Primary Color**: #D946EF (Deep Fuchsia/Magenta)
- **Secondary Colors**: #FBCFE8 (Soft Peach), #FDF2F8 (Baby Pink)
- **CTA Colors**: #A855F7 (Vibrant Purple), #F59E0B (Gold)
- **Font**: Vazirmatn (Persian web font)
- **Style**: Maximum UI density, rounded corners, gradients, promotional badges

## Tech Stack
- React with Vite
- Tailwind CSS
- TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Shadcn UI components

## Project Structure
```
client/src/
├── components/
│   ├── MarketingHeader.tsx  # Sticky header with navigation
│   ├── StoryCircles.tsx     # Instagram-style brand circles
│   ├── CountdownTimer.tsx   # Animated sale countdown
│   ├── HeroBentoGrid.tsx    # Hero section bento layout
│   ├── ProductCard.tsx      # Product display cards
│   ├── CategoryTabs.tsx     # Tabbed product categories
│   ├── CartSidebar.tsx      # Shopping cart drawer
│   ├── QuickViewModal.tsx   # Product quick view popup
│   ├── BrandShowcase.tsx    # Brand logo grid
│   ├── PromotionalBanner.tsx # Promotional banners
│   ├── Footer.tsx           # Site footer
│   └── examples/            # Component examples
└── pages/
    └── Home.tsx             # Main homepage
```

## User Preferences
- Persian/Farsi language throughout
- Bazaar-like UI density with minimal whitespace
- Heavy use of badges, ribbons, and promotional elements
- Rounded corners on all elements
- Gradient backgrounds (pink to purple)

## Recent Changes
- Initial frontend prototype created
- All core components implemented
- Mock data for products and brands
- Responsive design for mobile and desktop

## Next Steps (Backend)
- Add API routes for products and categories
- Implement shopping cart persistence
- Add user authentication
- Create checkout flow
- Integrate payment gateway (Zarinpal/Parsian)
