# Performance Optimization - Quick Reference Card

## 🚀 Quick Start

### Use Optimized ProductCard
```typescript
import ProductCard from './components/ProductCard_Optimized';
// ✅ Includes: Lazy loading, GPU acceleration, CSS containment
```

### Switch to Optimized App
```bash
mv App.tsx App_old.tsx && mv App_optimized.tsx App.tsx
```

---

## ⚡ Performance Utilities

### Lazy Loading
```typescript
import { useIntersectionObserver } from './components/hooks/useIntersectionObserver';

const [ref, isVisible] = useIntersectionObserver({
  threshold: 0.1,
  freezeOnceVisible: true
});

<div ref={ref}>
  {isVisible && <HeavyComponent />}
</div>
```

### Debounce
```typescript
import { debounce } from './components/utils/performance';

const search = debounce((query) => doSearch(query), 300);
```

### Smooth Scroll
```typescript
import { smoothScrollToTop } from './components/utils/performance';

<button onClick={smoothScrollToTop}>Top</button>
```

---

## 🎨 Animation Best Practices

### ✅ DO - GPU Accelerated
```typescript
style={{
  transform: 'translateY(-2px)',  // ✅ GPU
  opacity: 0.8,                   // ✅ GPU
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
}}
```

### ❌ DON'T - CPU Bound
```typescript
style={{
  top: '-2px',        // ❌ Triggers layout
  marginTop: '-2px',  // ❌ Triggers layout
  width: '100px'      // ❌ Triggers layout
}}
```

---

## 💾 CSS Performance Classes

```css
.gpu-accelerated     /* Force GPU layer */
.contain-strict      /* Isolate rendering */
.smooth-hover        /* Optimized hover */
.skeleton           /* Loading animation */
.scroll-smooth      /* Smooth scrolling */
```

---

## 📊 Performance Metrics

| Metric | Target | Tool |
|--------|--------|------|
| FPS | 60fps | DevTools Performance |
| LCP | <2.5s | Lighthouse |
| FID | <100ms | Lighthouse |
| CLS | <0.1 | Lighthouse |

---

## 🎯 Quick Checklist

**Code Performance:**
- [x] Products extracted from component
- [x] useMemo for expensive calculations
- [x] useCallback for event handlers
- [x] React.memo on ProductCard

**UI Performance:**
- [x] transform/opacity animations
- [x] CSS containment
- [x] Lazy loading images
- [x] will-change hints

**Accessibility:**
- [x] Reduced motion support
- [x] ARIA labels
- [x] Keyboard navigation
- [x] Screen reader friendly

---

## 🐛 Debug Performance Issues

### Chrome DevTools
1. Open DevTools (F12)
2. Performance tab → Record
3. Interact with page
4. Stop recording
5. Look for:
   - Long tasks (yellow/red)
   - Paint flashing
   - Layout shifts

### Enable Paint Flashing
1. DevTools → Rendering
2. ✅ Paint flashing
3. Interact with page
4. Green = good, Red = bad

---

## 📖 Documentation

- **PERFORMANCE_SUMMARY.md** - Complete overview
- **OPTIMIZATION_GUIDE.md** - Code optimizations
- **UI_PERFORMANCE_GUIDE.md** - UI optimizations

---

## 🎓 Key Concepts

**GPU Acceleration:** Use transform & opacity  
**CSS Containment:** Isolate rendering  
**Lazy Loading:** Load when visible  
**Debouncing:** Delay expensive operations  
**Memoization:** Cache calculations  

---

## 🔥 Common Patterns

### Hover State (Local)
```typescript
const [isHovered, setIsHovered] = useState(false);

<button
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
  style={{
    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
    transition: 'transform 0.2s ease-out'
  }}
>
```

### Image with Lazy Load
```typescript
const [ref, isVisible] = useIntersectionObserver();

<figure ref={ref}>
  {isVisible && (
    <img src={src} loading="lazy" decoding="async" />
  )}
</figure>
```

### Memoized Filter
```typescript
const filtered = useMemo(() =>
  products.filter(p => p.category === category),
  [category]
);
```

---

## ⚠️ Common Mistakes

1. **Animating layout properties** - Use transform
2. **Loading all images upfront** - Use lazy loading
3. **Global state for hover** - Use local state
4. **Overusing will-change** - Only when animating
5. **Ignoring reduced motion** - Add support

---

## 💡 Pro Tips

- Test on real devices, not just DevTools mobile mode
- Use Lighthouse in incognito (no extensions)
- Monitor paint areas with paint flashing
- Keep will-change to actively animated elements
- Batch DOM reads before writes
- Use passive event listeners for scroll/touch

---

**Made your app blazingly fast! 🚀**
