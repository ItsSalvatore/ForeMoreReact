# Foremore - Delivery Management Platform

A modern, full-featured delivery management application built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Pages
- **Today Dashboard** - Overview of active deliveries, routes, and recent activity with stats
- **Book** - Create new delivery bookings with customer and order details
- **Deliveries** - Manage all deliveries with advanced filtering (status, rider, team, dates)
- **Routes** - Route management with three tabs:
  - Redistribute routes by date and zone
  - Manage delivery zones
  - Vehicle management
- **Companies** - Manage partner companies with KvK and BTW information
- **Users** - User management for drivers and administrators
- **Settings** - Configure company info, notifications, API, and zone settings

### Special Features
- **Delivery Tracking** - Live tracking page with order details, delivery status, and driver information
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Modern UI** - Clean white background with glassy layered components and subtle shadows
- **Dutch Locale Ready** - Designed for the Dutch market with appropriate formatting

## 🎨 Design System

The application follows modern design principles:
- **White background** with layered glass-morphism components
- **Indigo/Blue color scheme** matching the Foremore brand
- **No grays** - clean, vibrant interface
- **Glassy navigation** with backdrop blur effects
- **Smooth transitions** and hover states
- **Responsive tables** with empty states
- **Status badges** with color coding

## 🛠️ Technology Stack

- **React 19** - Latest React version
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🗂️ Project Structure

```
foremore/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Table.tsx
│   │   ├── Layout.tsx       # Main layout wrapper
│   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   ├── Header.tsx       # Page header
│   │   └── Footer.tsx       # Footer with social links
│   ├── pages/               # Route pages
│   │   ├── TodayPage.tsx
│   │   ├── BookPage.tsx
│   │   ├── DeliveriesPage.tsx
│   │   ├── DeliveryTrackingPage.tsx
│   │   ├── RoutesPage.tsx
│   │   ├── CompaniesPage.tsx
│   │   ├── UsersPage.tsx
│   │   └── SettingsPage.tsx
│   ├── App.tsx              # Main app with routes
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/
│   └── logo.svg             # Brand logo
└── package.json
```

## 🎯 Key Components

### Table Component
Reusable table with:
- Column configuration
- Custom cell renderers
- Empty states
- Row click handlers

### Button Component
Variants: `primary`, `secondary`, `ghost`
Sizes: `sm`, `md`, `lg`
Supports icons and custom styling

### Input Component
Features:
- Labels
- Icons
- Error states
- Full form compatibility

## 🚦 Routes

- `/` - Redirects to Today
- `/today` - Dashboard overview
- `/book` - New delivery booking
- `/deliveries` - All deliveries list
- `/deliveries/:id` - Delivery tracking
- `/routes` - Route management
- `/companies` - Company management
- `/users` - User management
- `/settings` - Application settings

## 📱 Responsive Behavior

- Mobile-first design
- Sidebar navigation optimized for all screens
- Tables scroll horizontally on small screens
- Grid layouts adapt to screen size
- Touch-friendly buttons and inputs

## 🎨 Color Palette

Primary (Indigo):
- 600: `#1E5EFF` - Main brand color
- 700: `#0042E6` - Hover states
- 100-900: Full spectrum for UI elements

Status Colors:
- Green: Confirmed/Completed
- Yellow: Assigned/Pending
- Orange: Company badges
- Purple: Admin roles

## 📚 Documentation

This project follows industry-standard frontend development practices. For detailed information, see:

- **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)** - Complete design system documentation including colors, spacing, typography, and design decisions
- **[COMPONENT_LIBRARY.md](./COMPONENT_LIBRARY.md)** - Comprehensive component documentation with usage examples
- **[FRONTEND_STANDARDS.md](./FRONTEND_STANDARDS.md)** - Industry best practices and standards compliance

### Quick Reference

#### Updated Color Palette
- **Primary Blue:** `#3F51B5` (Material Indigo - action buttons)
- **Warning Yellow:** `#FFC107` (Edit buttons)
- **Success Green:** `#4CAF50` (Success notifications)
- **Sidebar Gradient:** `#6B7BC2` → `#5B6BB8`
- **Background:** `#FAFBFC` (Off-white for reduced eye strain)

#### Spacing System
Based on 4px grid (8-point compatible):
- **xs:** 4px (0.25rem)
- **sm:** 8px (0.5rem)
- **md:** 12px (0.75rem)
- **lg:** 16px (1rem)
- **xl:** 24px (1.5rem)
- **2xl:** 32px (2rem)

#### Component Standards
- **Touch targets:** Minimum 44×44px (Apple/Google standard)
- **Border radius:** 6-8px (modern, subtle)
- **Transitions:** 150-300ms (Material Design standard)
- **Shadows:** Multi-layer for depth perception
- **Typography:** System fonts (zero load time)
- **Accessibility:** WCAG 2.1 AA compliant

## 🔄 Next Steps

The application is ready for development! You can now:

1. Connect to a real backend API
2. Add authentication
3. Integrate Google Maps for live tracking
4. Add real-time updates with WebSockets
5. Implement data persistence
6. Add more advanced filtering
7. Create PDF reports
8. Add email notifications

## 📄 License

Built for Foremore - On-demand delivery platform for building materials

## 📞 Contact

- Email: contact@foremore.com
- Phone: +31 6 819 289 37
- KvK: 87891026
- BTW: NL864438977B01
