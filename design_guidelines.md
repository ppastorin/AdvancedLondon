# London Travel Guide - Design Guidelines

## Design Approach

**Hybrid Approach**: Drawing inspiration from Airbnb's visual storytelling + Google Maps' functional clarity, combined with Material Design principles for information-dense sections.

**Rationale**: This travel guide balances experiential discovery (browsing beautiful London locations) with practical utility (planning visits, finding nearby attractions). The design must inspire wanderlust while delivering precise information efficiently.

## Typography System

**Font Families** (via Google Fonts):
- Headlines: 'Playfair Display' (serif, elegant, evokes classic London)
- Body & UI: 'Inter' (clean, highly readable for information)

**Type Scale**:
- Hero/Page titles: text-5xl to text-6xl, font-semibold
- Category headers: text-3xl, font-semibold
- Attraction titles: text-2xl, font-semibold
- Section headers: text-xl, font-semibold
- Body text: text-base, font-normal
- Metadata (times/prices): text-sm, font-medium
- Captions: text-xs, text-gray-600

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 24** for consistent rhythm
- Component padding: p-6 or p-8
- Section spacing: py-16 or py-24
- Card gaps: gap-6 or gap-8
- Inline spacing: space-x-4 or space-y-6

**Grid System**:
- Container: max-w-7xl mx-auto px-4
- Attraction grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Detail pages: Two-column layout (2/3 content + 1/3 sidebar on lg screens)

## Page Structure

### Homepage
1. **Hero Section** (60vh min-height):
   - Large hero image of iconic London landmark (Big Ben, Tower Bridge, or London skyline)
   - Overlay with centered headline "Discover Hidden London" + subtitle
   - Primary search bar (prominent, with category filter dropdown)
   - Stats bar below: "250+ Locations | 4 Categories | Expert Curated"

2. **Category Navigation** (py-16):
   - Four large category cards in grid-cols-2 lg:grid-cols-4
   - Each card: Icon (large, 64px), category name, attraction count, brief tagline
   - Hover effect with subtle scale transform

3. **Featured Attractions** (py-24):
   - "Must-See Locations" section header
   - Grid of 6 featured attraction cards (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
   - Each card: Image (aspect-ratio-4/3), title, category badge, price indicator, visiting time

4. **Interactive Map Preview** (py-16):
   - Half-width map + half-width "Explore by Location" text and CTA
   - "View Full Map" button linking to dedicated map page

5. **Footer** (py-12):
   - Quick category links, About, Contact
   - "Created by Paolo Pastorino" attribution
   - Social links placeholder

### Category Pages (A, B, M, O)
1. **Category Header** (py-16):
   - Large category icon + full category name
   - Description of category (e.g., "Areas: Small and large areas, curious and original, to explore carefully")
   - Filter bar: Sort by (alphabetical, price, visiting time), View toggle (grid/list/map)

2. **Attractions Grid** (py-8):
   - Responsive grid same as homepage
   - Each card shows: Image, code (A1, B2, etc.), title, opening times icon + text, price badge, visiting time

### Attraction Detail Pages
1. **Hero Image** (50vh):
   - Full-width location image
   - Overlay with attraction code badge (top-left), title (bottom-left, large)

2. **Content Layout** (py-12, two-column on lg):
   - **Main Column (2/3 width)**:
     - Quick Info Bar: Opening times | Price | Visiting time (icon + text pairs)
     - Full description (text-lg leading-relaxed)
     - "History & Details" expandable section if applicable
     - Image gallery (if multiple images available)
   
   - **Sidebar (1/3 width)**:
     - Embedded Google Map with marker
     - "Get Directions" button
     - "Nearby Attractions" module:
       - List of 3-5 nearby locations (from PDF's 15' range)
       - Each: Small thumbnail, title, category badge, distance/time indicator
       - Links to those attraction pages
     - Quick share buttons

3. **Related Section** (py-16):
   - "More in [Category]" heading
   - Grid of 3 related attractions from same category

### Map View Page
1. **Full-Screen Map Interface**:
   - Left sidebar (w-96): 
     - Search input at top
     - Scrollable list of all attractions with minimal cards
     - Click to highlight on map
   - Right side: Full interactive Google Map
     - Custom markers colored by category
     - Marker clustering when zoomed out
     - Click marker → popup with attraction card (image, title, quick info, "View Details" link)
   - Toggle sidebar collapse for full-screen map

### Search Results
- Similar to category pages but with "Results for: [query]" header
- Highlight matching text in descriptions
- Show match category badges

## Component Library

### Attraction Card
- Container: rounded-xl overflow-hidden shadow-md hover:shadow-xl transition
- Image: aspect-ratio-4/3, object-cover
- Content padding: p-6
- Category badge: Absolute top-right on image, small pill badge
- Price indicator: Icon (Heroicons currency-pound) + text or "Free" badge
- Code display: Small monospace font, subtle background

### Search Bar
- Large input (h-12 or h-14) with rounded-full
- Icon (Heroicons magnifying-glass) left side
- Category dropdown integrated or adjacent
- Keyboard shortcut hint (⌘K) displayed on desktop

### Info Badges
- Opening times: Clock icon + text in small rounded badge
- Price: Pound icon + amount or "Free" in colored badge (green for free)
- Visiting time: Clock icon + duration estimate
- Style: Inline-flex items-center gap-2, px-4 py-2, rounded-full, text-sm

### Map Integration
- Use Google Maps JavaScript API
- Custom marker icons for each category (different colors)
- Info window styling matches attraction card design
- Smooth zoom/pan animations

### Category Icons
- Use Heroicons (via CDN)
- A (Areas): map-pin
- B (Buildings): building-office
- M (Museums): academic-cap
- O (Oddities): sparkles
- Size: 48px for large displays, 32px for cards

## Animations

**Minimal, purposeful motion**:
- Card hover: transform scale(1.02) + shadow elevation (150ms ease)
- Page transitions: Fade in content (300ms)
- Map marker clicks: Gentle bounce (200ms)
- Search results: Stagger fade-in by 50ms per item
- No scroll-triggered animations

## Accessibility

- Semantic HTML5 throughout (nav, main, article, aside)
- ARIA labels on all interactive map elements
- Focus states visible on all interactive elements (ring-2 ring-offset-2)
- Minimum contrast 4.5:1 for body text, 3:1 for large text
- Alt text for all location images describing the landmark
- Keyboard navigation: Tab through all cards, Enter to select
- Skip links for main navigation

## Images

**Image Strategy**:
- Hero image: Iconic London landmark (Tower Bridge at sunset or similar) - 1920x800px minimum
- Category page headers: Representative image for each category (e.g., colorful mews for Areas, Trellick Tower for Buildings)
- Attraction cards: Real photos of each location - 800x600px minimum, consistent aspect ratio
- Detail pages: 2-4 high-quality images per attraction showing different angles/details
- Use placeholder service (like Unsplash API with "london [attraction name]" queries) during development
- All images: Lazy loading, optimized formats (WebP with JPEG fallback)

## Responsive Behavior

- Mobile (< 768px): Single column, hamburger menu, stacked content, map full-width
- Tablet (768-1024px): Two columns for grids, sidebar becomes bottom sheet for map view
- Desktop (> 1024px): Full multi-column layouts, persistent sidebars, hover states active