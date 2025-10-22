# ProductCardPremium Component

A premium e-commerce product card with sophisticated layout and modern polish.

## Features

### Layout
- **Two-column structure** on desktop (768px+): Left = Product info, Right = Hero image
- **Single-column** on mobile (<768px): Image on top, info below
- Semantic HTML5 tags (`<article>`, `<header>`, `<footer>`)
- CSS Grid-based responsive layout
- Spacing in multiples of 8px for visual consistency

### Design Specifications

#### Colors
- **Background**: `#F8F7F4` - Soft neutral
- **Border**: `#E4E2DE` - 1px subtle border
- **Image Background**: `#FCFCFB` - Pure white for product images
- **Text Primary**: `#101316` - Deep black
- **Text Secondary**: `#6B7280` - Medium gray
- **Text Tertiary**: `#374151` - Dark gray

#### Typography
- **Title**: Fraunces 700 / 32px / 1.1 line-height / -0.01em tracking
- **Meta Labels**: Inter 500 / 12px uppercase / 0.08em tracking
- **Body Text**: Inter 400 / 15px / 1.6 line-height
- **Price**: Inter 600 / 20px / `#101316`

#### Visual Effects
- **Shadow (default)**: `0 2px 8px rgba(0,0,0,0.06)`
- **Shadow (hover)**: `0 8px 24px rgba(0,0,0,0.12)`
- **Image Shadow**: `0 2px 6px rgba(0,0,0,0.08)`
- **Inner Glow (hover)**: `inset 0 0 40px rgba(173, 199, 234, 0.15)`
- **Transition**: `0.25s ease` for smooth animations

### Interaction States

#### Default
- Clean, minimal appearance
- Subtle shadow for depth
- Standard colors

#### Hover
- Elevated shadow for prominence
- Soft inner glow on image zone
- Buttons lift up 2px with enhanced shadow
- Product image scales to 103%
- Smooth 0.25s ease transitions

#### Sold Out
- 65% opacity overlay
- "Sold Out" badge in top-left
- Disabled cart button (gray)
- Cursor set to `not-allowed`

#### Focus (Keyboard Navigation)
- 2px solid outline (`#101316`)
- 2px offset for visibility
- Applied to all interactive elements
- WCAG 2.1 AA compliant

### Accessibility Features

- **Semantic HTML**: Proper use of `<article>`, `<header>`, `<footer>`, `<h2>`, `<h3>`, `<p>`
- **ARIA Labels**: All icon-only buttons have descriptive `aria-label` attributes
- **Focus Outlines**: Clear, visible focus indicators
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Descriptive labels for all interactive elements

## Props Interface

\`\`\`typescript
interface ProductCardPremiumProps {
  product: Product;              // Product data object
  currentImageIndex: number;     // Index of current image being displayed
  isAddedToCart: boolean;        // Cart state for visual feedback
  onAddToCart: (productId: number) => void;  // Handler for add to cart
  onQuickView: (product: Product) => void;   // Handler for quick view
  onToggleImage: (productId: number) => void; // Handler for image toggle
  isSoldOut?: boolean;           // Optional sold-out state
}
\`\`\`

## Product Data Structure

\`\`\`typescript
interface Product {
  id: number;
  sku: string;           // SKU code (e.g., "LOC-001")
  serial: string;        // Serial number display (e.g., "001")
  title: string;         // Product title
  name: string;          // Product variant name
  subtitle: string;      // Product description
  price: string;         // Formatted price (e.g., "$119")
  imageUrl: string;      // Main product image
  category: string;      // Product category
  badges: string[];      // Array of badge labels
  color: string;         // Color name
  colorHex: string;      // Color hex code
  shippingNote: string;  // Shipping information
  alternateImages?: Array<{ url: string; label: string }>; // Optional alternate views
}
\`\`\`

## Usage Example

\`\`\`tsx
import ProductCardPremium from './components/ProductCardPremium';

function ProductGrid() {
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [addedToCart, setAddedToCart] = useState(new Set());
  
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))',
      gap: '24px'
    }}>
      {products.map(product => (
        <ProductCardPremium
          key={product.id}
          product={product}
          currentImageIndex={currentImageIndex[product.id] || 0}
          isAddedToCart={addedToCart.has(product.id)}
          onAddToCart={handleAddToCart}
          onQuickView={handleQuickView}
          onToggleImage={handleToggleImage}
          isSoldOut={product.stock === 0}
        />
      ))}
    </div>
  );
}
\`\`\`

## Responsive Breakpoints

- **Desktop (≥768px)**: Two-column layout (info left, image right)
- **Mobile (<768px)**: Single-column layout (image top, info bottom)
- **Grid adapts**: Product grid uses `auto-fit` with minimum 480px columns

## Performance Optimizations

- **Memoized**: Component wrapped in `React.memo` to prevent unnecessary re-renders
- **CSS Containment**: Grid layouts use CSS containment for better paint performance
- **Transform Animations**: Uses GPU-accelerated transforms for smooth hover effects
- **Will-change**: Strategic use of `will-change` for animated properties

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid support required
- Backdrop-filter support for glassmorphic effects
- Fallbacks for older browsers where appropriate

## Font Requirements

Ensure these fonts are loaded in your application:

\`\`\`css
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Inter:wght@400;500;600&display=swap');
\`\`\`

Already included in `/styles/globals.css`.

## Customization

To customize colors or spacing, modify the inline styles in the component. Key values to change:

- **Card background**: Line 52 `background: '#F8F7F4'`
- **Card border**: Line 53 `border: '1px solid #E4E2DE'`
- **Image background**: Line 361 `background: '#FCFCFB'`
- **Hover shadow**: Line 57-58 `boxShadow`
- **Spacing**: Update padding/gap values (all in multiples of 8px)

## Migration from Old Card

The new component maintains all existing functionality while improving:
- ✅ Visual hierarchy and balance
- ✅ Typography scale and consistency
- ✅ Hover states and micro-interactions
- ✅ Accessibility compliance
- ✅ Mobile responsiveness
- ✅ Code maintainability

All data bindings, handlers, and features are preserved from the original component.
