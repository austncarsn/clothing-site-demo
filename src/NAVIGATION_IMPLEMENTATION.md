# Navigation Implementation Guide

## 🚀 Quick Start (5 minutes)

### Step 1: Import Components

Add to top of your `App.tsx`:

```tsx
import { Navigation } from './components/Navigation';
import { SkipLink } from './components/SkipLink';
```

### Step 2: Replace Header

**Remove this:**
```tsx
<header style={{ background: '#1a1a1a', ... }}>
  <div>
    <nav>
      <button>Home</button>
      <button>New Arrival</button>
    </nav>
    {/* ... rest of old header ... */}
  </div>
</header>
```

**Add this:**
```tsx
<>
  <SkipLink />
  
  <Navigation
    cartCount={cartCount}
    onCartOpen={() => setIsCartOpen(true)}
    onPreviewOpen={() => setIsPreviewOpen(true)}
    currentPage="home"
  />
</>
```

### Step 3: Add ID to Main Content

```tsx
<main id="main-content" style={{ /* your styles */ }}>
  {/* Your existing content */}
</main>
```

### Step 4: Test!

1. Press **Tab** → Skip link should appear
2. Press **Tab** again → Navigate through menu
3. On mobile, click **hamburger** → Menu opens
4. Press **Esc** → Menu closes

**Done! 🎉**

---

## 📖 Detailed Implementation

### Props Reference

#### Navigation Component

```tsx
<Navigation
  cartCount={number}          // Number of items in cart
  onCartOpen={() => void}     // Function to open cart drawer
  onPreviewOpen={() => void}  // Function to open preview modal
  currentPage={string}        // Optional: 'home' | 'new-arrival' | 'about' | 'contact' | 'preview'
/>
```

**Example:**
```tsx
<Navigation
  cartCount={5}
  onCartOpen={() => setIsCartOpen(true)}
  onPreviewOpen={() => setIsPreviewOpen(true)}
  currentPage="home"
/>
```

---

### Mobile Menu Integration

The mobile menu automatically:
- Shows on screens <768px
- Hides on screens ≥768px
- Traps focus when open
- Locks scroll when open
- Closes on Esc key
- Returns focus on close

**No additional setup required!**

---

### Active Page Highlighting

To highlight the current page, pass `currentPage` prop:

```tsx
// On home page
<Navigation currentPage="home" {...otherProps} />

// On about page
<Navigation currentPage="about" {...otherProps} />

// On contact page
<Navigation currentPage="contact" {...otherProps} />
```

**Options:**
- `"home"` - Highlights Home link
- `"new-arrival"` - Highlights New Arrival
- `"about"` - Highlights About
- `"contact"` - Highlights Contact
- `"preview"` - Highlights Preview

---

### Customizing Links

To change navigation links, edit `/components/Navigation.tsx`:

**Desktop Primary Links (left side):**
```tsx
// Line ~88
<ul role="list">
  <li><a href="#home">Home</a></li>
  <li><a href="#new-arrival">New Arrival</a></li>
  {/* Add more links here */}
</ul>
```

**Desktop Secondary Links (right side):**
```tsx
// Line ~266
<ul role="list">
  <li><a href="#about">About</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><button onClick={onPreviewOpen}>Preview</button></li>
  {/* Add more links here */}
</ul>
```

**Mobile Menu Links:**

Edit `/components/MobileMenu.tsx` line ~117:
```tsx
[
  { label: 'Home', id: 'home', action: () => { /* ... */ } },
  { label: 'New Arrival', id: 'new-arrival' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
  { label: 'Preview', id: 'preview' }
  // Add more here
]
```

---

## 🎨 Styling Customization

### Colors

All colors use your existing design tokens:

```tsx
const COLORS = {
  background: '#1a1a1a',    // Dark header background
  foreground: '#f1f1f1',    // Light text
  accent: '#ADC7EA',        // Powder blue accent
  border: 'rgba(255, 255, 255, 0.1)' // Subtle borders
};
```

To change, edit these values in the components.

### Breakpoint

Mobile menu shows when viewport < 768px.

To change breakpoint, edit line ~29 in `Navigation.tsx`:
```tsx
setIsMobile(window.innerWidth < 768); // Change 768 to your preference
```

### Spacing

Desktop padding: `40px`  
Mobile padding: `16px`

To change, edit the padding values in `Navigation.tsx`.

---

## 🔧 Advanced Features

### Sticky Header Transition

The header shows a subtle shadow when scrolled:

```tsx
// Automatically applied when scrolling >10px
boxShadow: isScrolled ? '0 2px 8px rgba(0, 0, 0, 0.3)' : 'none'
```

### Scroll-to-Top

Home link scrolls smoothly to top:

```tsx
<a
  href="#home"
  onClick={(e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }}
>
  Home
</a>
```

### Cart Badge

Cart count badge automatically shows when `cartCount > 0`:

```tsx
{cartCount > 0 && (
  <span aria-live="polite">
    {cartCount}
  </span>
)}
```

---

## 🧪 Testing Your Implementation

### 1. Visual Test

**Desktop:**
- [ ] Three-column layout visible
- [ ] All links present
- [ ] Cart badge shows when items added
- [ ] Hover effects work

**Mobile:**
- [ ] Hamburger menu visible
- [ ] Logo centered
- [ ] Cart icon visible

### 2. Keyboard Test

- [ ] Press **Tab** from top
- [ ] Skip link appears
- [ ] Can navigate all links
- [ ] Focus visible on all elements
- [ ] **Esc** closes mobile menu

### 3. Screen Reader Test

**Quick test with Chrome:**
1. Right-click page
2. Inspect
3. Accessibility panel
4. Check "Enable" accessibility tree
5. Verify navigation landmarks present

### 4. Mobile Test

**Chrome DevTools:**
1. F12 to open DevTools
2. Cmd/Ctrl + Shift + M for device toolbar
3. Select "iPhone 12 Pro"
4. Click hamburger menu
5. Verify menu opens
6. Verify scroll locked

---

## 🐛 Troubleshooting

### Issue: Skip link not showing

**Cause:** SkipLink not first element

**Fix:**
```tsx
return (
  <>
    <SkipLink /> {/* Must be FIRST */}
    <Navigation />
    {/* ... rest ... */}
  </>
);
```

### Issue: Mobile menu not closing on Esc

**Cause:** Focus trap not attached

**Fix:** Ensure containerRef is used:
```tsx
<nav ref={containerRef as React.RefObject<HTMLElement>}>
```

### Issue: Background scrolls when menu open

**Cause:** Scroll lock not active

**Fix:** Check useScrollLock is called in MobileMenu:
```tsx
useScrollLock(isOpen); // Should be line 38
```

### Issue: Cart count not updating

**Cause:** Wrong prop passed

**Fix:**
```tsx
<Navigation 
  cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
  // Not just cartItems.length
/>
```

### Issue: Active page not highlighted

**Cause:** currentPage prop not passed

**Fix:**
```tsx
<Navigation currentPage="home" {...otherProps} />
```

---

## 📱 Responsive Behavior

### Desktop (≥768px)
```
┌─────────────────────────────────────────────┐
│ Home  New Arrival  │  AUSTIN CARSON  │      │
│                    │                 │ About│
│                    │                 │ ...  │
└─────────────────────────────────────────────┘
```

### Mobile (<768px)
```
┌─────────────────────┐
│ ☰  AUSTIN CARSON  🛒│
└─────────────────────┘
```

When menu open:
```
┌─────────────────────┐
│ MENU             ✕  │
├─────────────────────┤
│ Home                │
│ New Arrival         │
│ About               │
│ Contact             │
│ Preview             │
├─────────────────────┤
│ 🔍   👤   🛒(3)     │
└─────────────────────┘
```

---

## 🎯 Best Practices

### DO ✅

✅ Pass correct cartCount  
✅ Set currentPage for active state  
✅ Keep SkipLink first  
✅ Use provided callbacks  
✅ Test with keyboard  
✅ Test on real mobile devices  

### DON'T ❌

❌ Remove semantic HTML  
❌ Skip accessibility testing  
❌ Modify focus trap logic  
❌ Remove ARIA attributes  
❌ Make touch targets <44px  
❌ Disable keyboard navigation  

---

## 🔄 Migration from Old Header

### Before (Old Header)

```tsx
<header style={{ background: '#1a1a1a', ... }}>
  <div style={{ display: 'grid', ... }}>
    <nav>
      <button onClick={() => window.scrollTo({ top: 0 })}>
        Home
      </button>
      <button>New Arrival</button>
    </nav>
    
    <div>
      <h1>AUSTIN CARSON</h1>
    </div>
    
    <div>
      <button>About</button>
      <button>Contact</button>
      <button onClick={() => setIsPreviewOpen(true)}>
        Preview
      </button>
      <button><Search /></button>
      <button><User /></button>
      <button onClick={() => setIsCartOpen(true)}>
        <ShoppingCart />
        {cartCount > 0 && <span>{cartCount}</span>}
      </button>
    </div>
  </div>
</header>
```

### After (New Navigation)

```tsx
<>
  <SkipLink />
  
  <Navigation
    cartCount={cartCount}
    onCartOpen={() => setIsCartOpen(true)}
    onPreviewOpen={() => setIsPreviewOpen(true)}
    currentPage="home"
  />
</>
```

**Lines of code:** ~280 → ~8 ✨  
**Accessibility:** Poor → Excellent ✅  
**Mobile support:** None → Full ✅  
**Keyboard nav:** Partial → Complete ✅  

---

## 📊 What You Get

### Accessibility Features
✅ Semantic HTML  
✅ ARIA landmarks  
✅ Skip link  
✅ Keyboard navigation  
✅ Screen reader support  
✅ Focus management  
✅ WCAG 2.1 AA compliant  

### Mobile Features
✅ Responsive design  
✅ Touch-friendly (44px targets)  
✅ Hamburger menu  
✅ Focus trap  
✅ Scroll lock  
✅ Smooth animations  

### UX Features
✅ Active page highlighting  
✅ Hover effects  
✅ Cart badge  
✅ Sticky header  
✅ Smooth transitions  
✅ No layout shift  

---

## 🚀 Next Steps

1. **Implement** the navigation (5 minutes)
2. **Test** keyboard navigation (5 minutes)
3. **Test** on mobile device (5 minutes)
4. **Run** Lighthouse audit (2 minutes)
5. **Deploy** with confidence! 🎉

---

**Your navigation is now production-ready and fully accessible!** ✨

For questions or issues, refer to:
- `NAVIGATION_AUDIT.md` - Complete audit details
- `NAVIGATION_VALIDATION.md` - Testing checklist
