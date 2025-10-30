# Foremore Design System Documentation

## Overview
This document outlines the design system, color palette, spacing system, and component standards used in the Foremore delivery management application. All decisions are based on modern frontend development practices and industry standards.

---

## 🎨 Color Palette

### Primary Colors
Based on Material Design and the Figma wireframes:

```css
--primary-blue: #3F51B5;      /* Main action buttons (Redistribute, Zones, Vehicles) */
--primary-blue-hover: #3949AB; /* Hover state for primary buttons */
--sidebar-gradient-start: #6B7BC2; /* Sidebar top gradient */
--sidebar-gradient-mid: #5B6BB8;   /* Sidebar middle gradient */
--sidebar-active: #4A5BA8;    /* Active navigation item background */
```

**Why these colors?**
- Based on Material Design's Indigo palette (#3F51B5) for trust and professionalism
- High contrast for accessibility (WCAG AA compliant)
- Conveys reliability and technology in logistics industry

### Secondary Colors

```css
--warning-yellow: #FFC107;     /* Edit buttons, warnings */
--warning-yellow-hover: #FFB300; /* Hover state */
--success-green: #4CAF50;      /* Success messages, confirmations */
--success-green-bg: #D1FAE5;   /* Success toast background */
--error-red: #EF4444;          /* Error states, delete actions */
--orange-badge: #FEF3C7;       /* Status badge background (HORNBACH) */
--orange-badge-text: #92400E;  /* Status badge text */
```

**Why these colors?**
- Yellow (#FFC107): High visibility for important actions without alarm
- Green: Universal success indicator
- Orange badges: Matches company branding (HORNBACH)

### Neutral Colors

```css
--background: #FAFBFC;         /* Main background - off-white for reduced eye strain */
--card-white: #FFFFFF;         /* Card backgrounds */
--text-primary: #1E293B;       /* Main text (slate-900) */
--text-secondary: #64748B;     /* Secondary text (slate-600) */
--text-tertiary: #94A3B8;      /* Tertiary text (slate-400) */
--border-light: #E2E8F0;       /* Light borders (slate-200) */
--border-default: #CBD5E1;     /* Default borders (slate-300) */
```

**Why off-white background?**
- #FAFBFC reduces eye strain compared to pure white
- Provides subtle depth without being noticeable
- Industry standard (used by GitHub, Slack, Notion)

---

## 📏 Spacing System

### Base Unit: 4px
Following the 8-point grid system (common in Material Design, iOS, and modern web):

```css
--spacing-0: 0px;      /* 0 */
--spacing-1: 4px;      /* 0.25rem - xs gap */
--spacing-2: 8px;      /* 0.5rem - sm gap */
--spacing-3: 12px;     /* 0.75rem - md gap */
--spacing-4: 16px;     /* 1rem - lg gap */
--spacing-6: 24px;     /* 1.5rem - xl gap */
--spacing-8: 32px;     /* 2rem - 2xl gap */
--spacing-12: 48px;    /* 3rem - 3xl gap */
```

**Why 4px base unit?**
- Divisible by 2 for easy halving/doubling
- Creates visual rhythm and consistency
- Easy mental math for developers
- Scales well across different screen sizes

### Component Spacing Standards

#### Sidebar
```css
padding: 24px 0;              /* Top/bottom spacing */
nav-item-padding: 10px 12px;  /* Navigation items */
nav-gap: 2px;                 /* Space between nav items */
logo-margin-bottom: 32px;     /* Space after logo */
```

**Reasoning:**
- Generous padding prevents cramped feeling
- Minimal gaps between items maximizes screen real estate
- Logo spacing creates clear visual hierarchy

#### Cards
```css
padding: 16px;                /* Standard card padding */
margin-bottom: 16px;          /* Space between cards */
border-radius: 8px;           /* Modern, subtle rounding */
```

**Reasoning:**
- 16px padding is industry standard (Bootstrap, Material-UI)
- 8px border radius: modern but not overly rounded
- Consistent bottom margin creates predictable layouts

#### Tables
```css
cell-padding: 12px;           /* Horizontal padding */
cell-padding-y: 8px;          /* Vertical padding */
row-gap: 0px;                 /* No gap (divider lines instead) */
```

**Reasoning:**
- Compact for data density
- Sufficient touch targets (min 44px height per Apple/Google)
- Divider lines instead of gaps save space

#### Buttons
```css
padding-sm: 6px 12px;         /* Small buttons */
padding-md: 8px 16px;         /* Medium buttons */
padding-lg: 12px 24px;        /* Large buttons */
gap: 8px;                     /* Icon-to-text gap */
```

**Reasoning:**
- Follows Material Design button specs
- Min height of 36px for accessibility
- Icon gap prevents visual crowding

---

## 🔤 Typography Scale

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
```

**Why system fonts?**
- Zero load time (no web font download)
- Native look on each platform
- Optimized for screen rendering
- Used by GitHub, Medium, WordPress

### Type Scale
```css
--text-xs: 12px;      /* Table data, badges */
--text-sm: 14px;      /* Secondary text, nav items */
--text-base: 16px;    /* Body text, inputs */
--text-lg: 18px;      /* Card titles */
--text-xl: 20px;      /* Section headings */
--text-2xl: 24px;     /* Page titles (unused) */
--text-3xl: 30px;     /* Page titles */
```

**Why this scale?**
- Based on 16px root (browser default)
- 1.25x ratio for clear hierarchy
- Matches Tailwind's default scale

### Font Weights
```css
--font-normal: 400;    /* Body text */
--font-medium: 500;    /* Navigation, labels */
--font-semibold: 600;  /* Emphasis, buttons */
--font-bold: 700;      /* Page titles */
```

---

## 🎯 Component Standards

### Buttons

#### Primary Button
```css
background: #3F51B5;
color: white;
padding: 8px 16px;
border-radius: 6px;
font-weight: 500;
box-shadow: 0 1px 2px rgba(0,0,0,0.05);
```

**Usage:** Main actions (Redistribute, Zones, Vehicles)

#### Warning Button (Edit)
```css
background: #FFC107;
color: #1E293B;
padding: 6px 12px;
border-radius: 4px;
font-weight: 600;
```

**Usage:** Edit actions, requires attention but not dangerous

#### Hover States
```css
transform: translateY(-1px);  /* Subtle lift */
box-shadow: enhanced;         /* Deeper shadow */
```

**Why hover effects?**
- Provides immediate visual feedback
- Industry standard (used everywhere)
- Improves perceived responsiveness

### Input Fields

```css
padding: 8px 12px;
border: 1px solid #E2E8F0;
border-radius: 6px;
font-size: 14px;
transition: all 0.15s ease;

/* Focus state */
border-color: #3F51B5;
ring: 2px solid rgba(63, 81, 181, 0.1);
outline: none;
```

**Why these specs?**
- 40px min height for touch accessibility
- Visible focus state for keyboard navigation (WCAG requirement)
- Rounded corners match button style
- 0.15s transition feels responsive

### Cards

```css
background: white;
border-radius: 8px;
border: 1px solid rgba(226, 232, 240, 0.8);
box-shadow: 0 1px 2px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04);
```

**Why subtle shadows?**
- Elevation without distraction
- Based on Material Design elevation levels
- Multi-layer shadows for depth perception

### Tables

```css
/* Header */
background: rgba(248, 250, 252, 0.5);
font-size: 11px;
font-weight: 600;
text-transform: uppercase;
letter-spacing: 0.05em;
color: #64748B;

/* Cells */
padding: 12px;
font-size: 12px;
border-bottom: 1px solid #F1F5F9;
```

**Design decisions:**
- Uppercase headers: Clear hierarchy, industry standard
- Small font (11px/12px): Maximizes data density
- Letter spacing on headers: Improves readability at small sizes
- Light borders: Subtle row separation

---

## 🏗️ Layout Structure

### Sidebar Width: 176px (11rem)
**Rationale:**
- Accommodates text labels without wrapping
- Leaves maximum space for content
- Matches common admin dashboard patterns

### Content Max Width: None (fluid)
**Rationale:**
- Tables need horizontal space
- Data-dense applications benefit from full width
- Responsive without arbitrary constraints

### Vertical Rhythm
```css
section-spacing: 24px;   /* Between major sections */
card-spacing: 16px;      /* Between cards */
element-spacing: 12px;   /* Between related elements */
```

---

## ♿ Accessibility Standards

### Color Contrast
All text meets WCAG AA standards:
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: Clear focus states

### Touch Targets
Minimum 44×44px clickable area (Apple/Google guidelines):
- Buttons: 36-44px height
- Table rows: 40px+ height
- Checkboxes: 20px with padding

### Keyboard Navigation
- All interactive elements focusable
- Visible focus rings
- Logical tab order

### Screen Readers
- Semantic HTML (nav, main, aside)
- ARIA labels where needed
- Alt text for icons

---

## 📱 Responsive Breakpoints

```css
--mobile: 640px;      /* sm */
--tablet: 768px;      /* md */
--desktop: 1024px;    /* lg */
--wide: 1280px;       /* xl */
```

### Mobile-First Approach
Base styles for mobile, enhance for larger screens:
```css
/* Mobile first */
.sidebar { display: none; }

/* Tablet and up */
@media (min-width: 768px) {
  .sidebar { display: flex; }
}
```

---

## 🎭 Animation Standards

### Transition Timing
```css
--transition-fast: 150ms;    /* Hover states, highlights */
--transition-base: 200ms;    /* General interactions */
--transition-slow: 300ms;    /* Modals, large movements */
```

**Easing Functions:**
```css
--ease-out: cubic-bezier(0, 0, 0.2, 1);      /* Decelerating */
--ease-in: cubic-bezier(0.4, 0, 1, 1);       /* Accelerating */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1); /* Smooth */
```

**Why these timings?**
- 150-300ms: Sweet spot for perceived responsiveness
- Too fast (<100ms): Jarring
- Too slow (>400ms): Sluggish
- Based on Google Material Motion guidelines

---

## 📊 Industry Best Practices Followed

### ✅ Design Patterns
1. **Consistent Navigation** - Fixed sidebar, always accessible
2. **Breadcrumb Trail** - Clear page hierarchy (page titles)
3. **Data Tables** - Sortable, filterable, scannable
4. **Action Buttons** - Color-coded by importance
5. **Toast Notifications** - Non-blocking feedback

### ✅ User Experience
1. **Progressive Disclosure** - Show important info first
2. **Confirmation Dialogs** - Prevent destructive actions
3. **Loading States** - Indicate processing
4. **Error Prevention** - Validation and clear labels
5. **Undo/Redo** - Where appropriate

### ✅ Performance
1. **System Fonts** - Zero web font load time
2. **Lazy Loading** - Load data as needed
3. **Debounced Search** - Reduce API calls
4. **Optimized Images** - (when added)
5. **Code Splitting** - Per-route bundles

### ✅ Maintainability
1. **Design Tokens** - Centralized values
2. **Component Library** - Reusable pieces
3. **TypeScript** - Type safety
4. **Consistent Naming** - BEM-like conventions
5. **Documentation** - This file!

---

## 🔄 Migration from Previous Design

### Changes Made
1. **Sidebar:** Icon-only → Text + icons (better UX)
2. **Colors:** Generic indigo → Specific Material Blue (#3F51B5)
3. **Edit Buttons:** Orange → Yellow (better visibility)
4. **Spacing:** Inconsistent → 4px grid system
5. **Typography:** Mixed sizes → Defined scale

### Why These Changes?
- **Better Usability:** Text labels reduce cognitive load
- **Brand Consistency:** Matches Figma wireframes
- **Accessibility:** Improved contrast and sizing
- **Developer Experience:** Predictable patterns
- **Scalability:** System scales to new features

---

## 🚀 Future Improvements

### Short-term
- [ ] Add dark mode support
- [ ] Implement skeleton loaders
- [ ] Add micro-interactions (button press animations)
- [ ] Optimize table virtualization for 1000+ rows

### Long-term
- [ ] Design system Storybook
- [ ] Automated accessibility testing
- [ ] Performance budgets
- [ ] Component versioning

---

## 📚 References

- **Material Design 3:** https://m3.material.io/
- **Apple Human Interface Guidelines:** https://developer.apple.com/design/
- **WCAG 2.1 AA:** https://www.w3.org/WAI/WCAG21/quickref/
- **8-Point Grid System:** https://spec.fm/specifics/8-pt-grid
- **Tailwind CSS:** https://tailwindcss.com/ (inspiration for scale)

---

**Version:** 1.0  
**Last Updated:** 2025-01-30  
**Maintained By:** Development Team

