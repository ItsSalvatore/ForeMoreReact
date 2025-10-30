# Foremore Component Library

## Overview
This document catalogs all reusable components, their props, usage patterns, and styling guidelines.

---

## 🔘 Button Component

**Location:** `src/components/ui/Button.tsx`

### Variants

#### Primary
```tsx
<Button variant="primary">
  Save Changes
</Button>
```
- **Color:** #3F51B5 (Material Indigo 500)
- **Use case:** Main actions, form submissions
- **Hover:** Slightly darker (#3949AB), subtle lift

#### Secondary
```tsx
<Button variant="secondary">
  Cancel
</Button>
```
- **Color:** White background, border
- **Use case:** Secondary actions, cancel operations
- **Hover:** Light gray background

#### Warning (Yellow)
```tsx
<Button variant="warning">
  Edit
</Button>
```
- **Color:** #FFC107 (Amber 500)
- **Use case:** Edit actions, requires attention
- **Text color:** Dark (#1E293B) for contrast

#### Orange (Deprecated - use warning)
```tsx
<Button variant="orange">
  Edit
</Button>
```
- **Note:** Being phased out in favor of `warning`

### Sizes
```tsx
<Button size="sm">Small</Button>    // 32px height
<Button size="md">Medium</Button>   // 40px height (default)
<Button size="lg">Large</Button>    // 48px height
```

### With Icons
```tsx
<Button variant="primary" icon={<Save size={16} />}>
  Save Changes
</Button>
```
- Icon-text gap: 8px
- Icon size: 16-20px depending on button size

### Accessibility
- Minimum height: 36px (touch target)
- Focus ring: 2px solid color
- Disabled state: 50% opacity, cursor not-allowed

---

## 📝 Input Component

**Location:** `src/components/ui/Input.tsx`

### Basic Usage
```tsx
<Input 
  label="Email Address"
  placeholder="Enter your email"
  type="email"
/>
```

### With Icon
```tsx
<Input 
  label="Search"
  icon={<Search size={18} />}
  placeholder="Search orders..."
/>
```

### With Error
```tsx
<Input 
  label="Phone Number"
  error="Please enter a valid phone number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
```

### Specifications
- **Height:** 40px
- **Padding:** 8px 12px
- **Font size:** 14px
- **Border:** 1px solid #E2E8F0
- **Border radius:** 6px
- **Focus:** Border changes to #3F51B5, 2px ring

### States
1. **Default:** Gray border (#E2E8F0)
2. **Focus:** Blue border + ring
3. **Error:** Red border (#EF4444)
4. **Disabled:** Gray background, not editable

---

## 🎴 Card Component

**Usage:** Via CSS class `card-elevated`

```tsx
<div className="card-elevated p-6">
  <h2>Card Title</h2>
  <p>Card content...</p>
</div>
```

### Specifications
- **Background:** White (#FFFFFF)
- **Border:** 1px solid rgba(226, 232, 240, 0.8)
- **Border radius:** 8px
- **Shadow:** Multi-layer for depth
  ```css
  box-shadow: 
    0 1px 2px rgba(0,0,0,0.06),
    0 1px 3px rgba(0,0,0,0.04);
  ```
- **Hover:** Enhanced shadow, 2px lift

### Padding Variants
- `p-4`: 16px (compact)
- `p-6`: 24px (default)
- `p-8`: 32px (spacious)

---

## 📊 Table Component

### Structure
```tsx
<table className="w-full text-sm">
  <thead className="bg-slate-50/50 border-b border-slate-200">
    <tr>
      <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
        Header
      </th>
    </tr>
  </thead>
  <tbody className="bg-white divide-y divide-slate-100">
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-3 py-2 text-xs">
        Cell content
      </td>
    </tr>
  </tbody>
</table>
```

### Specifications

#### Header
- **Background:** rgba(248, 250, 252, 0.5) - very light gray
- **Font size:** 11px
- **Font weight:** 600 (semibold)
- **Text transform:** Uppercase
- **Letter spacing:** 0.05em (wider)
- **Color:** #64748B (slate-600)
- **Padding:** 8px 12px

#### Body Cells
- **Font size:** 12px
- **Padding:** 8px 12px
- **Border:** 1px solid #F1F5F9 (bottom only)
- **Hover:** Background changes to rgba(248, 250, 252, 0.5)

#### Row Height
- **Minimum:** 40px (accessibility)
- **Actual:** 42-44px with padding

### Best Practices
1. Use `text-left` for text columns
2. Use `text-right` for numbers
3. Add `truncate` for long text
4. Implement sorting on headers
5. Add loading skeletons

---

## 🔔 Toast Notification

**Location:** `src/components/ui/Toast.tsx`

### Usage
```tsx
const [showToast, setShowToast] = useState(false);

{showToast && (
  <Toast
    message="Routes were successfully cleared"
    type="success"
    onClose={() => setShowToast(false)}
    duration={5000}
  />
)}
```

### Types

#### Success
- **Background:** #D1FAE5 (green-100)
- **Border:** #10B981 (green-500)
- **Icon:** CheckCircle
- **Use:** Confirmations, completed actions

#### Error
- **Background:** #FEE2E2 (red-100)
- **Border:** #EF4444 (red-500)
- **Icon:** XCircle
- **Use:** Errors, failed operations

#### Warning
- **Background:** #FEF3C7 (yellow-100)
- **Border:** #F59E0B (amber-500)
- **Icon:** AlertCircle
- **Use:** Warnings, cautions

### Specifications
- **Position:** Fixed bottom-right
- **Width:** Min 320px
- **Padding:** 16px
- **Border radius:** 8px
- **Shadow:** Large shadow for prominence
- **Animation:** Slide in from bottom
- **Duration:** 5 seconds default
- **Z-index:** 50 (high layer)

---

## 🗺️ MapView Component

**Location:** `src/components/MapView.tsx`

### Usage
```tsx
<MapView
  center={[52.3676, 4.9041]}
  zoom={13}
  markers={[
    {
      position: [52.3376, 4.8797],
      title: 'Delivery Location',
      address: 'Rheastraat 12, Amsterdam'
    }
  ]}
/>
```

### Props
- `center`: [lat, lng] - Map center coordinates
- `zoom`: number (1-18) - Zoom level
- `markers`: Array of marker objects

### Specifications
- **Tiles:** OpenStreetMap
- **Height:** Flexible (set by parent)
- **Border radius:** 8px
- **Controls:** Zoom, attribution
- **Interaction:** Pan, zoom, click markers

### Best Practices
1. Set explicit height on parent
2. Use appropriate zoom for context
3. Limit markers for performance
4. Add loading states
5. Handle geolocation errors

---

## 📂 Modal Component

**Location:** `src/components/ui/Modal.tsx`

### Usage
```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Assign Driver"
>
  <div className="space-y-4">
    {/* Modal content */}
  </div>
</Modal>
```

### Specifications
- **Backdrop:** rgba(0, 0, 0, 0.5) with blur
- **Modal width:** max-width 512px
- **Background:** White
- **Border radius:** 16px
- **Shadow:** 2xl shadow
- **Z-index:** 50 (modal layer)
- **Animation:** Fade in

### Structure
```
Modal
├── Backdrop (click to close)
└── Content
    ├── Header (title + close button)
    ├── Body (scrollable)
    └── Footer (optional, for actions)
```

### Accessibility
- Focus trap (keyboard stays in modal)
- ESC key closes modal
- Click outside closes modal
- ARIA labels present

---

## 🎨 Status Badge

### Usage
```tsx
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide" 
      style={{backgroundColor: '#FEF3C7', color: '#92400E'}}>
  HORNBACH
</span>
```

### Variants

#### Confirmed (Yellow)
```css
background: #FEF3C7;
color: #92400E;
```

#### Assigned (Blue)
```css
background: #DBEAFE;
color: #1E40AF;
```

#### In Transit (Indigo)
```css
background: #E0E7FF;
color: #3730A3;
```

#### Delivered (Green)
```css
background: #D1FAE5;
color: #065F46;
```

### Specifications
- **Font size:** 10px
- **Font weight:** 700 (bold)
- **Padding:** 2px 6px
- **Border radius:** 4px
- **Text transform:** Uppercase
- **Letter spacing:** Wide (0.05em)

---

## 🔄 Loading Component

**Location:** `src/components/ui/Loading.tsx`

### Usage
```tsx
// Inline spinner
<Loading />

// Full-page overlay
<LoadingOverlay />
```

### Specifications
- **Size:** 64px diameter
- **Border width:** 4px
- **Color:** #3F51B5 (primary)
- **Animation:** Rotate 1s linear infinite
- **Background:** Transparent (inline) or blurred backdrop (overlay)

---

## 🎯 Sidebar Navigation

**Location:** `src/components/Sidebar.tsx`

### Structure
```
Sidebar (176px width)
├── Logo + Brand Name
├── Main Navigation
│   ├── Today
│   ├── Book
│   ├── Deliveries
│   ├── Routes (active)
│   ├── Companies
│   ├── Users
│   └── Quick actions
└── Bottom Section
    ├── Settings
    └── User Profile
```

### Specifications
- **Width:** 176px (11rem)
- **Background:** Linear gradient
  ```css
  background: linear-gradient(
    to bottom,
    #6B7BC2,  /* top */
    #5B6BB8,  /* middle */
    #5B6BB8   /* bottom */
  );
  ```
- **Text color:** White (90% opacity when inactive)
- **Active item:** #4A5BA8 background, shadow
- **Padding:** 24px vertical, 12px horizontal
- **Gap:** 2px between items

### Navigation Item
```tsx
<NavLink
  to="/routes"
  className={({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-lg ${
      isActive ? 'bg-[#4A5BA8] text-white' : 'text-white/90'
    }`
  }
>
  <Route size={20} />
  <span className="text-sm font-medium">Routes</span>
</NavLink>
```

---

## 📋 Best Practices Summary

### Component Design
1. **Single Responsibility:** Each component does one thing well
2. **Props over State:** Pass data down, events up
3. **Composition:** Build complex UIs from simple components
4. **Accessibility:** WCAG AA compliant by default
5. **TypeScript:** All props typed

### Styling
1. **Utility-First:** Tailwind classes for rapid development
2. **Design Tokens:** CSS variables for consistency
3. **No Magic Numbers:** Use design token variables
4. **Mobile-First:** Responsive by default
5. **Dark Mode Ready:** Prepared for future implementation

### Performance
1. **Lazy Loading:** Code-split by route
2. **Memoization:** React.memo for expensive components
3. **Debouncing:** For search and input handlers
4. **Virtual Scrolling:** For large lists (to be implemented)
5. **Image Optimization:** Next/Image or similar (when needed)

### Testing (To Be Implemented)
1. Unit tests for utility functions
2. Component tests with React Testing Library
3. E2E tests with Playwright/Cypress
4. Accessibility tests with axe-core
5. Visual regression tests

---

**Last Updated:** 2025-01-30  
**Version:** 1.0

