# NEW Luxury WEDDING DECORATORS - MVP Development Plan

## Project Overview
High-end, mobile-first booking and ordering website for luxury wedding decorators with WhatsApp integration.

## Color Palette (Placeholders - will use elegant defaults)
- Primary: #8B5CF6 (Purple for luxury feel)
- Accent1: #F59E0B (Gold accent)
- Accent2: #EC4899 (Pink highlight)
- Neutral: #374151 (Dark gray text)
- Background: #FAFAF9 (Warm white)

## Files to Create/Modify

### 1. Core Layout & Navigation
- **src/components/Layout.tsx** - Main layout with mobile drawer and bottom nav
- **src/components/MobileDrawer.tsx** - Mobile navigation drawer
- **src/components/BottomNav.tsx** - Bottom navigation bar

### 2. Pages
- **src/pages/Index.tsx** - Hero section with CTAs (REWRITE)
- **src/pages/Services.tsx** - Wedding decoration services menu
- **src/pages/Book.tsx** - Booking form with WhatsApp integration
- **src/pages/Gallery.tsx** - Photo gallery with lightbox
- **src/pages/Reviews.tsx** - Reviews and ratings
- **src/pages/Contact.tsx** - Contact info with WhatsApp button

### 3. Components
- **src/components/ServiceCard.tsx** - Service item cards
- **src/components/BookingForm.tsx** - Booking form component
- **src/components/WhatsAppButton.tsx** - Floating WhatsApp button

### 4. Configuration
- **index.html** - Update title and meta tags

## Key Features to Implement
1. Mobile-first responsive design
2. WhatsApp integration for bookings (7451034689)
3. Service catalog with detailed cards
4. Photo gallery with lightbox
5. Review system
6. Contact page with map integration
7. Smooth animations and micro-interactions

## Tech Stack
- React + TypeScript
- Shadcn/ui components
- Tailwind CSS
- Lucide React icons
- React Router for navigation