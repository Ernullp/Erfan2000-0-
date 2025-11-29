# DermaRokh Design Guidelines

## Design Approach
**Reference-Based**: Inspired by Persian e-commerce leaders Khanoumi, Digikala, and Rojashop - characterized by vibrant, sales-focused interfaces with maximum UI density creating a bazaar-like shopping experience.

## Core Design Principles
1. **Maximum UI Density**: "Every pixel should sell something" - minimal whitespace, heavy promotional elements
2. **Barbiecore Meets Professional Beauty**: Playful yet credible aesthetic balancing fun with trust
3. **RTL-First Design**: All layouts, text, and interactions flow right-to-left for Persian/Farsi users
4. **Visual Excitement**: Animated elements, gradients, shadows, and constant visual stimulation

## Color System
- **Primary**: #D946EF (deep fuchsia/magenta) - main brand color, CTAs, highlights
- **Secondary**: #FBCFE8 (soft peach) and #FDF2F8 (baby pink) - backgrounds, cards, accents
- **CTA Accent**: #A855F7 (vibrant purple) or #F59E0B (gold) - urgent actions, discounts
- **Text**: #1F2937 (dark gray) - primary readable text
- **Gradients**: Pink-to-purple backgrounds throughout for depth and vibrancy

## Typography
- **Primary Font**: Persian/Farsi web fonts (Vazir, IRANSans, or similar) via CDN
- **Hierarchy**: Bold weights for prices/discounts, medium for headings, regular for body
- **Direction**: RTL text direction with proper Persian number formatting

## Layout System
- **Spacing**: Tight spacing with p-2, p-3, gap-2, gap-3 for dense layouts; p-4, p-6 for section padding
- **Container**: max-w-7xl for main content, but edge-to-edge for promotional strips
- **Density**: Multi-column grids everywhere - 2-4 columns on desktop, stack on mobile

## Component Library

### Sticky Marketing Header
- Two-tier structure: top promotional strip + main navigation/search
- Search bar prominence with rounded corners
- Category mega-menu on hover
- Persian text navigation links

### Hero Bento Grid
- Asymmetric grid layout (mix of large feature + smaller promotional tiles)
- Rounded corners on all cards
- Gradient overlays on images
- Discount badges and "NEW" ribbons overlaid

### Instagram Story Circles
- Horizontal scrolling row of circular brand/category avatars
- Gradient borders (pink-to-purple) around circles
- Persian labels below each circle

### Animated Countdown Strip
- Full-width banner with gradient background
- Large countdown timer with Persian numbers
- Animated entrance (subtle pulse or slide)
- Urgent CTA language in Persian

### Product Cards (Critical Element)
- Rounded corners on card container
- Product image with hover zoom
- Multiple badges: discount percentage, "تخفیف" (discount), "جدید" (new), stock status
- Price display: crossed-out original + discounted price in larger, bold text
- Quick purchase button with purple/gold accent
- Brand logo badge in corner
- Rating stars and review count
- Free shipping ribbon when applicable

### Tabbed Categories
- Horizontal tab navigation with underline indicator
- Active tab with fuchsia accent color
- Smooth tab switching with fade transitions

### Footer
- Multi-column layout: customer service, quick links, brands, newsletter
- Trust badges and payment icons
- Social media links
- All Persian text

## Promotional Elements (Use Everywhere)
- **Badges**: Circular or rounded-rectangle, bright colors, high contrast
- **Ribbons**: Corner ribbons for "فروش ویژه" (special sale)
- **Banners**: Full-width strips between sections
- **Stickers**: "Hot", "New", percentage discounts

## Interaction Patterns
- Minimal hover effects (maintain visual busyness)
- Quick-view modals for products
- Sticky "Add to Cart" bar on scroll
- Toast notifications for cart actions

## Images
- **Hero Bento Grid**: Mix of lifestyle cosmetic photography and product shots with gradient overlays
- **Product Cards**: Clean white-background product photography
- **Story Circles**: Circular brand logos or category icons
- **Promotional Banners**: Lifestyle beauty imagery with Persian text overlays
- No large single hero image - bento grid approach instead

## Responsive Behavior
- Mobile: Single column, collapse categories to hamburger, story circles scroll horizontally
- Tablet: 2-column product grids, maintain promotional density
- Desktop: 3-4 column grids, full category navigation visible

## Persian Brands Featured
L'Oreal Paris, Neutrogena, Lafarrerr, Inlay - use real brand logos via external URLs or placeholder representations