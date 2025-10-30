# Component Usage Guide

## Quick Reference for Common Patterns

This guide provides copy-paste examples for the most common UI patterns in the Foremore application.

---

## 📋 Page Structure Template

```tsx
import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function ExamplePage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Page Title</h1>
          <p className="text-slate-600 mt-1">Page description</p>
        </div>
        <Button variant="primary" icon={<Plus size={18} />}>
          Add New
        </Button>
      </div>

      {/* Filters Section */}
      <div className="card-elevated p-4">
        <div className="flex gap-3">
          <Input
            icon={<Search size={18} />}
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button variant="secondary">Filter</Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="card-elevated">
        {/* Your content here */}
      </div>
    </div>
  );
}
```

---

## 🔘 Button Examples

### Primary Action
```tsx
<Button variant="primary">
  Save Changes
</Button>
```

### With Icon
```tsx
import { Save } from 'lucide-react';

<Button variant="primary" icon={<Save size={18} />}>
  Save
</Button>
```

### Secondary Button
```tsx
<Button variant="secondary">
  Cancel
</Button>
```

### Warning (Edit) Button
```tsx
import { Edit } from 'lucide-react';

<Button variant="warning" size="sm" icon={<Edit size={14} />}>
  Edit
</Button>
```

### Button Group
```tsx
<div className="flex gap-2">
  <Button variant="primary">Confirm</Button>
  <Button variant="secondary">Cancel</Button>
</div>
```

---

## 📝 Form Patterns

### Basic Form
```tsx
import { useState } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Mail, Phone, User } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Full Name"
        icon={<User size={18} />}
        placeholder="Enter your name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      
      <Input
        label="Email Address"
        type="email"
        icon={<Mail size={18} />}
        placeholder="email@example.com"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      
      <Input
        label="Phone Number"
        type="tel"
        icon={<Phone size={18} />}
        placeholder="+31 6 1234 5678"
        value={formData.phone}
        onChange={(e) => setFormData({...formData, phone: e.target.value})}
      />
      
      <div className="flex gap-2 pt-4">
        <Button variant="primary" type="submit">
          Submit
        </Button>
        <Button variant="secondary" type="button">
          Cancel
        </Button>
      </div>
    </form>
  );
}
```

### Form with Validation
```tsx
const [errors, setErrors] = useState<{[key: string]: string}>({});

<Input
  label="Email Address"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
/>
```

---

## 📊 Data Table Pattern

```tsx
export default function DataTableExample() {
  const data = [
    { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive' },
  ];

  return (
    <div className="card-elevated overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50/50 border-b border-slate-200">
          <tr>
            <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
              Name
            </th>
            <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
              Email
            </th>
            <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
              Status
            </th>
            <th className="px-3 py-2 text-right text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-3 py-2 text-xs font-medium text-slate-900">
                {row.name}
              </td>
              <td className="px-3 py-2 text-xs text-slate-600">
                {row.email}
              </td>
              <td className="px-3 py-2 text-xs">
                <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                  row.status === 'Active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-slate-100 text-slate-600'
                }`}>
                  {row.status}
                </span>
              </td>
              <td className="px-3 py-2 text-right">
                <Button variant="warning" size="sm">
                  Edit
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

---

## 🎴 Card Patterns

### Simple Card
```tsx
<div className="card-elevated p-6">
  <h2 className="text-lg font-semibold text-slate-900 mb-2">
    Card Title
  </h2>
  <p className="text-slate-600">
    Card content goes here
  </p>
</div>
```

### Stats Card
```tsx
<div className="card-elevated p-6">
  <div className="flex items-start justify-between">
    <div>
      <p className="text-xs font-medium text-slate-600 uppercase tracking-wide">
        Total Deliveries
      </p>
      <p className="text-3xl font-bold text-slate-900 mt-2">
        1,234
      </p>
      <p className="text-xs text-green-600 mt-1">
        +12.5% from last month
      </p>
    </div>
    <Package className="text-indigo-600" size={24} />
  </div>
</div>
```

### Card with Actions
```tsx
<div className="card-elevated p-6">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-lg font-semibold text-slate-900">
      Recent Activity
    </h2>
    <Button variant="ghost" size="sm">
      View All
    </Button>
  </div>
  {/* Card content */}
</div>
```

---

## 🔔 Toast Notification Pattern

```tsx
import { useState } from 'react';
import Toast from '../components/ui/Toast';
import Button from '../components/ui/Button';

export default function ToastExample() {
  const [showToast, setShowToast] = useState(false);

  return (
    <>
      <Button onClick={() => setShowToast(true)}>
        Show Success Message
      </Button>

      {showToast && (
        <Toast
          message="Operation completed successfully"
          type="success"
          onClose={() => setShowToast(false)}
          duration={5000}
        />
      )}
    </>
  );
}
```

---

## 📱 Modal Dialog Pattern

```tsx
import { useState } from 'react';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [driverName, setDriverName] = useState('');

  const handleAssign = () => {
    // Handle assignment logic
    setIsOpen(false);
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Assign Driver
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Assign Driver"
      >
        <div className="space-y-4">
          <Input
            label="Driver Name"
            placeholder="Select driver..."
            value={driverName}
            onChange={(e) => setDriverName(e.target.value)}
          />
          
          <div className="flex gap-2 pt-4">
            <Button variant="primary" onClick={handleAssign}>
              Assign
            </Button>
            <Button variant="secondary" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
```

---

## 🗺️ Map Integration Pattern

```tsx
import MapView from '../components/MapView';

export default function MapExample() {
  const deliveryLocations = [
    {
      position: [52.3676, 4.9041] as [number, number],
      title: 'HORNBACH Amsterdam',
      address: 'Rheastraat 12, Amsterdam'
    },
    {
      position: [52.3376, 4.8797] as [number, number],
      title: 'Customer Location',
      address: 'Hoofdweg 234, Amsterdam'
    }
  ];

  return (
    <div className="card-elevated overflow-hidden" style={{ height: '400px' }}>
      <MapView
        center={[52.3676, 4.9041]}
        zoom={13}
        markers={deliveryLocations}
      />
    </div>
  );
}
```

---

## 🎯 Status Badge Pattern

```tsx
// Success status
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide bg-green-100 text-green-800">
  DELIVERED
</span>

// Warning status
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide badge-confirmed">
  HORNBACH
</span>

// Info status
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide badge-assigned">
  ASSIGNED
</span>

// In Progress status
<span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide badge-in-transit">
  IN TRANSIT
</span>
```

---

## 👤 Avatar Pattern

```tsx
// Helper function
const getAvatarColor = (name: string) => {
  const colors = [
    'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 
    'bg-blue-500', 'bg-green-500', 'bg-yellow-500'
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
};

const getAvatarInitials = (name: string) => {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Usage
<div className={`w-8 h-8 rounded-full ${getAvatarColor('John Doe')} flex items-center justify-center text-white text-xs font-bold`}>
  {getAvatarInitials('John Doe')}
</div>
```

---

## 🔍 Search with Filters Pattern

```tsx
import { useState } from 'react';
import { Search, Filter, Calendar } from 'lucide-react';

export default function SearchFilters() {
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [dateFrom, setDateFrom] = useState('');

  return (
    <div className="space-y-3">
      {/* Search bar */}
      <div className="card-elevated p-3">
        <Input
          icon={<Search size={18} />}
          placeholder="Search orders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Filter buttons */}
      <div className="flex gap-2 flex-wrap">
        <select 
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-transit">In Transit</option>
          <option value="delivered">Delivered</option>
        </select>

        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="w-auto"
        />

        <Button variant="secondary" icon={<Filter size={16} />}>
          More Filters
        </Button>
      </div>
    </div>
  );
}
```

---

## 📋 Checkbox Selection Pattern

```tsx
import { useState } from 'react';

export default function CheckboxTable() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const data = [
    { id: '1', name: 'Route A' },
    { id: '2', name: 'Route B' },
  ];

  const handleToggle = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleToggleAll = () => {
    if (selectedIds.size === data.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(data.map(item => item.id)));
    }
  };

  return (
    <>
      {selectedIds.size > 0 && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-slate-600">
            {selectedIds.size} selected
          </span>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => setSelectedIds(new Set())}
          >
            Clear ({selectedIds.size})
          </Button>
        </div>
      )}

      <table className="w-full">
        <thead>
          <tr>
            <th className="w-12">
              <input
                type="checkbox"
                checked={selectedIds.size === data.length}
                onChange={handleToggleAll}
                className="w-4 h-4"
              />
            </th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item.id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedIds.has(item.id)}
                  onChange={() => handleToggle(item.id)}
                  className="w-4 h-4"
                />
              </td>
              <td>{item.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
```

---

## 🎨 Color Utility Classes

```tsx
// Text colors
<p className="text-slate-900">Primary text</p>
<p className="text-slate-600">Secondary text</p>
<p className="text-slate-400">Tertiary text</p>

// Background colors
<div className="bg-[#3F51B5]">Primary blue</div>
<div className="bg-[#FFC107]">Warning yellow</div>
<div className="bg-[#4CAF50]">Success green</div>

// Border colors
<div className="border border-slate-200">Light border</div>
<div className="border border-slate-300">Medium border</div>
```

---

## 📐 Spacing Utility Reference

```tsx
// Padding
p-2   // 8px all sides
p-3   // 12px all sides
p-4   // 16px all sides
p-6   // 24px all sides
p-8   // 32px all sides

// Padding X/Y
px-4  // 16px left-right
py-2  // 8px top-bottom

// Gap (flex/grid)
gap-2 // 8px gap
gap-3 // 12px gap
gap-4 // 16px gap

// Margin
mb-4  // 16px bottom margin
mt-6  // 24px top margin

// Space between children
space-y-4 // 16px vertical gap
space-x-3 // 12px horizontal gap
```

---

## 🎭 Hover & Transition Patterns

```tsx
// Button hover with lift
<button className="transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
  Hover me
</button>

// Card hover
<div className="card-elevated transition-all hover:shadow-md">
  Hover card
</div>

// Table row hover
<tr className="hover:bg-slate-50/50 transition-colors">
  <td>Cell content</td>
</tr>

// Link hover
<a className="text-indigo-600 hover:text-indigo-800 transition-colors">
  Click me
</a>
```

---

## ✅ Best Practices Checklist

When creating new components:

- [ ] Use `card-elevated` class for cards
- [ ] Apply proper spacing (gap-2, gap-3, gap-4)
- [ ] Use semantic HTML (nav, main, aside, section)
- [ ] Include ARIA labels for icons
- [ ] Ensure 44px minimum touch targets
- [ ] Add hover states to interactive elements
- [ ] Use design token colors (not arbitrary hex)
- [ ] Include loading and error states
- [ ] Test keyboard navigation
- [ ] Verify color contrast (WCAG AA)

---

**Pro Tip:** All examples use TypeScript. Remove type annotations if using plain JavaScript.

**Next Steps:** See [COMPONENT_LIBRARY.md](./COMPONENT_LIBRARY.md) for detailed component API documentation.

