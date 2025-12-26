# Cafe Repertwahr (कैफे रिपोर्टवाहर)

A sophisticated full-stack React application for Cafe Repertwahr - "Where Art Meets Appetite" - Lucknow's favorite art cafe.

## Features

- 🎨 **Artistic Design**: Deep burgundy, antique parchment, and charcoal color palette with elegant typography
- 📱 **Fully Responsive**: Mobile-first design that works beautifully on all devices
- 🎭 **Dynamic Status Indicator**: Real-time open/closed status based on current time
- 📖 **Digital Menu**: Categorized menu with "Must Try" highlights and price indicators
- 🎪 **Events Section**: Showcase of theater performances and live music events
- 📚 **Bookstore Integration**: Display of current reads available at the cafe
- 🛒 **Online Ordering**: Full shopping cart experience for takeaway and delivery
- 📅 **Table Reservations**: Modal-based reservation system
- 📍 **Location & Contact**: Interactive map and quick action buttons
- ⭐ **Reviews Carousel**: Customer testimonials with smooth transitions
- 📸 **Social Feed**: Instagram-style gallery showcasing the cafe's artistic vibe
- ✨ **Smooth Animations**: Framer Motion powered transitions and scroll effects

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx       # Main navigation with mobile menu
│   ├── Hero.jsx             # Hero section with cinematic fade-in
│   ├── Menu.jsx             # Digital menu with categories
│   ├── Events.jsx           # Events and performances section
│   ├── Bookstore.jsx        # Current reads showcase
│   ├── OnlineOrdering.jsx   # Shopping cart and ordering
│   ├── Reservation.jsx      # Table reservation modal
│   ├── LocationInfo.jsx     # Map and contact information
│   ├── Reviews.jsx          # Customer reviews carousel
│   ├── SocialFeed.jsx       # Instagram-style gallery
│   ├── StatusIndicator.jsx  # Live open/closed status
│   └── Footer.jsx           # Footer with links and info
├── App.jsx                  # Main app component
├── main.jsx                 # React entry point
└── index.css                # Global styles and Tailwind imports
```

## Color Palette

- **Deep Burgundy**: `#4A0E0E` - Primary brand color
- **Antique Parchment**: `#F5F2E7` - Background and light elements
- **Charcoal Gray**: `#2C2C2C` - Text and dark elements

## Typography

- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

## Key Features Explained

### Dynamic Status Indicator
The status indicator automatically shows "Open Now" or "Closed · Opens at 12 PM" based on the current time. The cafe hours are 12 PM - 11 PM.

### Online Ordering
Full shopping cart functionality with:
- Add to cart
- Quantity management
- Remove items
- Total calculation
- Responsive cart modal

### Table Reservations
Modal-based reservation system with form validation for:
- Name
- Date (with minimum date validation)
- Time
- Number of guests (1-10)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Cafe Repertwahr.

---

**Cafe Repertwahr** - Where Art Meets Appetite 🎨☕

