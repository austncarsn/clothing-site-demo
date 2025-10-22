/**
 * AUSTIN CARSON - Premium Editorial Portfolio
 * Optimized for performance, stability, and maintainability
 * 
 * Key Optimizations:
 * - Extracted product data to prevent recreation on render
 * - Memoized filtered products and callbacks
 * - Componentized UI for better organization
 * - Centralized constants and utilities
 * - Added helpful comments throughout
 */

import { useState, useCallback, useMemo } from 'react';
import { Search, ShoppingCart, User, X, Plus, Minus, Trash2, ZoomIn, ChevronRight, Heart, Share2, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './components/ui/sheet';
import { toast, Toaster } from 'sonner@2.0.3';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import ProductCard from './components/ProductCard';
import { PRODUCTS, type Product } from './components/data/products';
import { COLORS, FONTS, CATEGORIES, type Category } from './components/constants';
import { parsePrice, getCurrentImage, getCurrentImageLabel, filterProductsByCategory, isCategoryAvailable, isFeaturedBadge } from './components/utils/helpers';

// ========================================
// TYPES
// ========================================
interface CartItem {
  product: Product;
  quantity: number;
}

// ========================================
// MAIN APP COMPONENT
// ========================================
export default function App() {
  // ========================================
  // STATE MANAGEMENT
  // ========================================
  const [selectedFilter, setSelectedFilter] = useState<Category>('All');
  const [addedToCart, setAddedToCart] = useState<Set<number>>(new Set());
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<Record<number, number>>({});
  const [isImageZoomed, setIsImageZoomed] = useState<boolean>(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);

  // ========================================
  // MEMOIZED VALUES
  // ========================================
  
  // Filter products based on selected category
  const filteredProducts = useMemo(() => 
    filterProductsByCategory(PRODUCTS, selectedFilter),
    [selectedFilter]
  );

  // Calculate total cart item count
  const cartCount = useMemo(() => 
    cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  // Calculate cart subtotal
  const cartSubtotal = useMemo(() => 
    cartItems.reduce((sum, item) => {
      const price = parsePrice(item.product.price);
      return sum + (price * item.quantity);
    }, 0),
    [cartItems]
  );

  // ========================================
  // CART HANDLERS (useCallback for performance)
  // ========================================
  
  /**
   * Add product to cart or increment quantity if already exists
   * Shows temporary "added" state and toast notification
   */
  const handleAddToCart = useCallback((productId: number) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Temporary visual feedback
    setAddedToCart(prev => new Set(prev).add(productId));
    
    // Check if product already in cart
    const existingItem = cartItems.find(item => item.product.id === productId);
    
    // Update cart items
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing) {
        return prev.map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    // Show toast notification
    toast.success(existingItem ? 'Quantity updated!' : 'Added to cart!', {
      description: `${product.title} • ${product.price}`,
      duration: 2000,
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        letterSpacing: '0.02em',
      }
    });

    // Remove "added" state after animation
    setTimeout(() => {
      setAddedToCart(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 900);
  }, [cartItems]);

  /**
   * Update quantity of product in cart
   * Ensures minimum quantity of 1
   */
  const handleUpdateQuantity = useCallback((productId: number, change: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.product.id === productId) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  }, []);

  /**
   * Remove product from cart completely
   * Shows toast notification
   */
  const handleRemoveFromCart = useCallback((productId: number) => {
    const product = PRODUCTS.find(p => p.id === productId);
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    
    if (product) {
      toast.info('Removed from cart', {
        description: product.title,
        duration: 2000,
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          letterSpacing: '0.02em',
        }
      });
    }
  }, []);

  // ========================================
  // IMAGE TOGGLE HANDLER
  // ========================================
  
  /**
   * Toggle between main and alternate product images
   * Cycles through all available images
   */
  const toggleProductImage = useCallback((productId: number) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product?.alternateImages || product.alternateImages.length === 0) return;

    setCurrentImageIndex(prev => {
      const current = prev[productId] || 0;
      const maxIndex = product.alternateImages!.length;
      return {
        ...prev,
        [productId]: (current + 1) % (maxIndex + 1)
      };
    });
  }, []);

  // ========================================
  // RENDER
  // ========================================
  return (
    <div style={{
      minHeight: '100vh',
      background: COLORS.background,
      color: COLORS.almostBlack
    }}>
      {/* ========================================
          GLOBAL HEADER
          ======================================== */}
      <header style={{
        background: COLORS.navyBlack,
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(8px)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 40px'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: '40px',
            padding: '20px 0'
          }}>
            {/* Left Navigation */}
            <nav style={{
              display: 'flex',
              gap: '32px',
              alignItems: 'center'
            }}>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f1f1f1',
                  fontFamily: FONTS.mono,
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: 0
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
              >
                Home
              </button>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f1f1f1',
                  fontFamily: FONTS.mono,
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: 0
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
              >
                New Arrival
              </button>
            </nav>

            {/* Center - Brand Name */}
            <div style={{ textAlign: 'center' }}>
              <h1 style={{
                margin: 0,
                fontFamily: 'var(--font-mono)',
                fontWeight: '700',
                fontSize: '32px',
                lineHeight: '1',
                letterSpacing: '0.08em',
                color: COLORS.white,
                textShadow: `0 2px 8px rgba(173, 199, 234, 0.15)`
              }}>
                AUSTIN CARSON
              </h1>
            </div>

            {/* Right Navigation + Utilities */}
            <div style={{
              display: 'flex',
              gap: '32px',
              alignItems: 'center',
              justifyContent: 'flex-end'
            }}>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f1f1f1',
                  fontFamily: FONTS.mono,
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: 0
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
              >
                About
              </button>
              <button
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f1f1f1',
                  fontFamily: FONTS.mono,
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: 0
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
              >
                Contact
              </button>
              <button
                onClick={() => setIsPreviewOpen(true)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#f1f1f1',
                  fontFamily: FONTS.mono,
                  fontSize: '11px',
                  fontWeight: '600',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: 0
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
              >
                Preview
              </button>
              
              {/* Icon Utilities */}
              <div style={{
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                paddingLeft: '16px',
                borderLeft: '1px solid rgba(255, 255, 255, 0.15)'
              }}>
                {/* Search Icon */}
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#f1f1f1',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
                  aria-label="Search"
                >
                  <Search size={20} strokeWidth={1.5} />
                </button>

                {/* Account Icon */}
                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#f1f1f1',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#f1f1f1'}
                  aria-label="Account"
                >
                  <User size={20} strokeWidth={1.5} />
                </button>

                {/* Cart Icon with Badge */}
                <button
                  onClick={() => setIsCartOpen(true)}
                  style={{
                    position: 'relative',
                    background: 'none',
                    border: 'none',
                    color: cartCount > 0 ? COLORS.powderBlue : '#f1f1f1',
                    cursor: 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                  onMouseLeave={(e) => {
                    if (cartCount === 0) {
                      e.currentTarget.style.color = '#f1f1f1';
                    }
                  }}
                  aria-label={`Shopping cart with ${cartCount} items`}
                >
                  <ShoppingCart size={20} strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <span style={{
                      position: 'absolute',
                      top: '-8px',
                      right: '-8px',
                      minWidth: '18px',
                      height: '18px',
                      background: COLORS.powderBlue,
                      color: COLORS.navyBlack,
                      borderRadius: '0',
                      display: 'grid',
                      placeItems: 'center',
                      fontFamily: FONTS.mono,
                      fontSize: '9px',
                      fontWeight: '800',
                      lineHeight: '1',
                      padding: '0 4px'
                    }}>
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================
          MAIN CONTENT
          ======================================== */}
      <main style={{
        maxWidth: '1180px',
        margin: '28px auto 80px',
        padding: '0 16px'
      }}>
        {/* Subheader with Filter Tabs */}
        <header style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'end',
          color: COLORS.almostBlack,
          marginBottom: '18px',
          paddingTop: '16px'
        }}>
          <h1 style={{
            margin: 0,
            fontFamily: FONTS.mono,
            fontWeight: '700',
            fontSize: '14px',
            lineHeight: '1.1',
            letterSpacing: '0.18em',
            textTransform: 'uppercase'
          }}>
            Product Registry // Mockup Design
          </h1>

          {/* Category Filter Buttons */}
          <nav style={{ display: 'flex', gap: '8px' }}>
            {CATEGORIES.map((filter) => {
              const isActive = selectedFilter === filter;
              const isAvailable = isCategoryAvailable(filter);
              
              return (
                <button
                  key={filter}
                  onClick={() => isAvailable && setSelectedFilter(filter)}
                  disabled={!isAvailable}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: '32px',
                    padding: '0 14px',
                    border: isActive ? `2px solid ${COLORS.powderBlue}` : `1px solid rgba(0,0,0,0.15)`,
                    color: isActive ? COLORS.almostBlack : COLORS.gray600,
                    background: isActive ? COLORS.powderBlue : 'transparent',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: '700',
                    fontSize: '11px',
                    lineHeight: '1',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: isAvailable ? 'pointer' : 'not-allowed',
                    opacity: isAvailable ? 1 : 0.5,
                    transition: 'all var(--transition-fast)',
                    boxShadow: isActive ? `0 2px 6px rgba(173, 199, 234, 0.3)` : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (isAvailable && !isActive) {
                      e.currentTarget.style.borderColor = 'rgba(173, 199, 234, 0.8)';
                      e.currentTarget.style.color = COLORS.almostBlack;
                      e.currentTarget.style.background = 'rgba(173, 199, 234, 0.15)';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)';
                      e.currentTarget.style.color = COLORS.gray600;
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  {filter}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Product Grid */}
        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
          gap: '16px'
        }}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currentImageIndex={currentImageIndex[product.id] || 0}
              isAddedToCart={addedToCart.has(product.id)}
              onAddToCart={handleAddToCart}
              onQuickView={setQuickViewProduct}
              onToggleImage={toggleProductImage}
            />
          ))}
        </section>
      </main>

      {/* ========================================
          MODALS & DRAWERS
          ======================================== */}

      {/* Quick View Modal - TODO: Extract to component */}
      <Dialog open={quickViewProduct !== null} onOpenChange={(open) => {
        if (!open) {
          setQuickViewProduct(null);
          setIsImageZoomed(false);
        }
      }}>
        <DialogContent 
          className="max-w-[96vw] w-[1400px] border-0 p-0"
          style={{
            backgroundColor: COLORS.white,
            borderRadius: '0',
            border: `2px solid ${COLORS.almostBlack}`,
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          <DialogTitle className="sr-only">Quick View: {quickViewProduct?.title}</DialogTitle>
          <DialogDescription className="sr-only">
            Quick view of {quickViewProduct?.name}
          </DialogDescription>
          {quickViewProduct && (
            <div style={{
              display: 'grid',
              gridTemplateRows: 'auto 1fr',
              maxHeight: '92vh'
            }}>
              {/* Modal Header */}
              <header style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr auto auto',
                alignItems: 'center',
                gap: '16px',
                padding: '20px 28px',
                borderBottom: `2px solid ${COLORS.almostBlack}`,
                background: COLORS.white
              }}>
                <div style={{
                  fontFamily: FONTS.mono,
                  fontWeight: '800',
                  fontSize: '12px',
                  lineHeight: '1',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: COLORS.gray600
                }}>
                  {quickViewProduct.serial}
                </div>
                <h2 style={{
                  margin: 0,
                  fontFamily: FONTS.mono,
                  fontWeight: '800',
                  fontSize: '16px',
                  lineHeight: '1.1',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: COLORS.almostBlack
                }}>
                  {quickViewProduct.title}
                </h2>
                <div style={{
                  fontFamily: FONTS.mono,
                  fontWeight: '800',
                  fontSize: '24px',
                  lineHeight: '1',
                  color: COLORS.almostBlack
                }}>
                  {quickViewProduct.price}
                </div>
              </header>

              {/* Modal Body */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1.3fr 1fr',
                overflow: 'auto'
              }}
              className="quick-view-body">
                {/* Left - Image */}
                <div 
                  onClick={() => setIsImageZoomed(true)}
                  style={{
                    background: COLORS.gray200,
                    display: 'grid',
                    placeItems: 'center',
                    padding: '40px',
                    borderRight: `1px solid ${COLORS.gray300}`,
                    cursor: 'zoom-in',
                    position: 'relative',
                    minHeight: '650px'
                  }}>
                  <ImageWithFallback
                    src={getCurrentImage(quickViewProduct, currentImageIndex[quickViewProduct.id] || 0)}
                    alt={quickViewProduct.title}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '750px',
                      objectFit: 'contain',
                      transition: 'transform 0.2s'
                    }}
                  />
                  {/* Zoom Hint */}
                  <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    right: '16px',
                    background: 'rgba(0, 0, 0, 0.7)',
                    color: COLORS.white,
                    padding: '8px 12px',
                    borderRadius: '0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: FONTS.mono,
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    pointerEvents: 'none'
                  }}>
                    <ZoomIn size={14} />
                    Click to Zoom
                  </div>
                  {/* Image Toggle Button */}
                  {quickViewProduct.alternateImages && quickViewProduct.alternateImages.length > 0 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleProductImage(quickViewProduct.id);
                      }}
                      style={{
                        position: 'absolute',
                        bottom: '16px',
                        left: '16px',
                        appearance: 'none',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        background: 'rgba(255, 255, 255, 0.95)',
                        color: COLORS.almostBlack,
                        fontFamily: FONTS.mono,
                        fontWeight: '700',
                        fontSize: '11px',
                        lineHeight: '1',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        padding: '10px 14px',
                        borderRadius: '0',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        pointerEvents: 'auto'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = COLORS.powderBlue;
                        e.currentTarget.style.borderColor = COLORS.powderBlue;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                      }}
                    >
                      View: {getCurrentImageLabel(quickViewProduct, currentImageIndex[quickViewProduct.id] || 0)}
                      <ChevronRight size={14} strokeWidth={2.5} />
                    </button>
                  )}
                </div>

                {/* Right - Details */}
                <div style={{
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px'
                }}>
                  <div>
                    <h3 style={{
                      margin: '0 0 12px 0',
                      fontFamily: FONTS.mono,
                      fontWeight: '800',
                      fontSize: '28px',
                      lineHeight: '1.15',
                      letterSpacing: '0.02em',
                      textTransform: 'uppercase',
                      color: COLORS.almostBlack
                    }}>
                      {quickViewProduct.name}
                    </h3>
                    <p style={{
                      margin: 0,
                      color: COLORS.gray600,
                      fontSize: '15px',
                      lineHeight: '1.5',
                      fontFamily: FONTS.serif
                    }}>
                      {quickViewProduct.subtitle}
                    </p>
                  </div>

                  {/* Meta */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}>
                    <div style={{
                      display: 'flex',
                      gap: '8px',
                      flexWrap: 'wrap'
                    }}>
                      {quickViewProduct.badges.map((badge, idx) => {
                        const isFeatured = isFeaturedBadge(badge);
                        return (
                          <span
                            key={idx}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              height: '26px',
                              padding: '0 12px',
                              border: isFeatured ? `1px solid ${COLORS.powderBlue}` : `1px solid ${COLORS.gray300}`,
                              borderRadius: '0',
                              background: isFeatured ? COLORS.powderBlue : COLORS.white,
                              fontFamily: FONTS.mono,
                              fontWeight: '800',
                              fontSize: '11px',
                              lineHeight: '1',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: isFeatured ? '#0a0e12' : COLORS.almostBlack
                            }}
                          >
                            {badge}
                          </span>
                        );
                      })}
                    </div>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      color: COLORS.gray600,
                      fontFamily: FONTS.mono,
                      fontWeight: '600',
                      fontSize: '13px',
                      lineHeight: '1'
                    }}>
                      <span style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        background: quickViewProduct.colorHex,
                        border: '1px solid #d9e3f2',
                        boxShadow: 'inset 0 0 0 2px #fff'
                      }} />
                      {quickViewProduct.color}
                    </span>
                  </div>

                  {/* Actions */}
                  <div style={{
                    display: 'grid',
                    gap: '12px',
                    marginTop: '16px'
                  }}>
                    <button
                      onClick={() => {
                        handleAddToCart(quickViewProduct.id);
                        setQuickViewProduct(null);
                      }}
                      style={{
                        appearance: 'none',
                        border: `2px solid ${COLORS.almostBlack}`,
                        background: COLORS.almostBlack,
                        color: COLORS.white,
                        fontFamily: FONTS.mono,
                        fontWeight: '800',
                        fontSize: '13px',
                        lineHeight: '1',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        padding: '16px 20px',
                        borderRadius: '0',
                        cursor: 'pointer',
                        transition: 'all 0.15s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = COLORS.powderBlue;
                        e.currentTarget.style.borderColor = COLORS.powderBlue;
                        e.currentTarget.style.color = '#0b1116';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = COLORS.almostBlack;
                        e.currentTarget.style.borderColor = COLORS.almostBlack;
                        e.currentTarget.style.color = COLORS.white;
                      }}
                    >
                      Add to Cart
                    </button>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px'
                    }}>
                      <button
                        style={{
                          appearance: 'none',
                          border: `2px solid ${COLORS.gray300}`,
                          background: COLORS.white,
                          color: COLORS.almostBlack,
                          fontFamily: FONTS.mono,
                          fontWeight: '700',
                          fontSize: '12px',
                          lineHeight: '1',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          padding: '14px 16px',
                          borderRadius: '0',
                          cursor: 'pointer',
                          transition: 'all 0.15s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = COLORS.almostBlack;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = COLORS.gray300;
                        }}
                      >
                        <Heart size={14} /> Favorite
                      </button>
                      <button
                        style={{
                          appearance: 'none',
                          border: `2px solid ${COLORS.gray300}`,
                          background: COLORS.white,
                          color: COLORS.almostBlack,
                          fontFamily: FONTS.mono,
                          fontWeight: '700',
                          fontSize: '12px',
                          lineHeight: '1',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          padding: '14px 16px',
                          borderRadius: '0',
                          cursor: 'pointer',
                          transition: 'all 0.15s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = COLORS.almostBlack;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = COLORS.gray300;
                        }}
                      >
                        <Share2 size={14} /> Share
                      </button>
                    </div>
                  </div>

                  {/* Footer Info */}
                  <div style={{
                    marginTop: '24px',
                    padding: '16px',
                    background: '#f9f9f9',
                    border: `1px solid ${COLORS.gray300}`
                  }}>
                    <div style={{
                      fontFamily: FONTS.mono,
                      fontWeight: '700',
                      fontSize: '10px',
                      lineHeight: '1',
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: COLORS.gray600,
                      marginBottom: '8px'
                    }}>
                      SN {quickViewProduct.sku}
                    </div>
                    <div style={{
                      fontFamily: FONTS.serif,
                      fontSize: '13px',
                      color: COLORS.gray600
                    }}>
                      {quickViewProduct.shippingNote}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Cart Drawer - TODO: Extract to component */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent 
          side="right"
          className="w-full sm:w-[480px] p-0 border-0"
          style={{
            background: COLORS.cartBackground,
            borderLeft: `2px solid ${COLORS.powderBlue}`
          }}
        >
          <SheetTitle className="sr-only">Shopping Cart</SheetTitle>
          <SheetDescription className="sr-only">
            View and manage items in your shopping cart
          </SheetDescription>
          <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Header */}
            <div style={{
              padding: '24px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h2 style={{
                margin: 0,
                fontFamily: FONTS.mono,
                fontWeight: '800',
                fontSize: '14px',
                lineHeight: '1',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.white
              }}>
                Shopping Cart ({cartCount})
              </h2>
            </div>

            {/* Cart Items */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px'
            }}>
              {cartItems.length === 0 ? (
                <div style={{
                  display: 'grid',
                  placeItems: 'center',
                  height: '100%',
                  textAlign: 'center',
                  color: COLORS.info,
                  fontFamily: FONTS.serif,
                  fontSize: '14px'
                }}>
                  Your cart is empty
                </div>
              ) : (
                <div style={{
                  display: 'grid',
                  gap: '12px'
                }}>
                  {cartItems.map((item) => (
                    <article
                      key={item.product.id}
                      style={{
                        background: COLORS.white,
                        border: `1px solid ${COLORS.gray300}`,
                        borderRadius: '0',
                        overflow: 'hidden'
                      }}
                    >
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '80px 1fr auto',
                        gap: '12px',
                        padding: '12px'
                      }}>
                        {/* Product Image */}
                        <div style={{
                          width: '80px',
                          height: '80px',
                          background: COLORS.gray200,
                          display: 'grid',
                          placeItems: 'center',
                          border: `1px solid ${COLORS.gray300}`
                        }}>
                          <ImageWithFallback
                            src={item.product.imageUrl}
                            alt={item.product.title}
                            style={{
                              width: '70px',
                              height: '70px',
                              objectFit: 'contain'
                            }}
                          />
                        </div>

                        {/* Product Info */}
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px'
                        }}>
                          <h3 style={{
                            margin: 0,
                            fontFamily: FONTS.mono,
                            fontWeight: '800',
                            fontSize: '12px',
                            lineHeight: '1.2',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            color: COLORS.almostBlack
                          }}>
                            {item.product.title}
                          </h3>
                          <div style={{
                            fontFamily: FONTS.mono,
                            fontSize: '11px',
                            color: COLORS.gray600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}>
                            <span style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              background: item.product.colorHex,
                              border: '1px solid #d9e3f2'
                            }} />
                            {item.product.color}
                          </div>
                          <div style={{
                            fontFamily: FONTS.mono,
                            fontWeight: '800',
                            fontSize: '14px',
                            color: COLORS.almostBlack
                          }}>
                            {item.product.price}
                          </div>
                        </div>

                        {/* Quantity & Remove */}
                        <div style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          alignItems: 'flex-end'
                        }}>
                          <button
                            onClick={() => handleRemoveFromCart(item.product.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: COLORS.gray500,
                              cursor: 'pointer',
                              padding: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = COLORS.error}
                            onMouseLeave={(e) => e.currentTarget.style.color = COLORS.gray500}
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0',
                            border: `1px solid ${COLORS.gray300}`,
                            background: COLORS.white
                          }}>
                            <button
                              onClick={() => handleUpdateQuantity(item.product.id, -1)}
                              disabled={item.quantity <= 1}
                              style={{
                                background: 'none',
                                border: 'none',
                                borderRight: `1px solid ${COLORS.gray300}`,
                                color: item.quantity <= 1 ? '#ccc' : COLORS.almostBlack,
                                cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer',
                                padding: '6px 8px',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'background 0.15s'
                              }}
                              onMouseEnter={(e) => {
                                if (item.quantity > 1) {
                                  e.currentTarget.style.background = COLORS.gray200;
                                }
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'none';
                              }}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{
                              fontFamily: FONTS.mono,
                              fontWeight: '700',
                              fontSize: '13px',
                              minWidth: '32px',
                              textAlign: 'center',
                              color: COLORS.almostBlack
                            }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleUpdateQuantity(item.product.id, 1)}
                              style={{
                                background: 'none',
                                border: 'none',
                                borderLeft: `1px solid ${COLORS.gray300}`,
                                color: COLORS.almostBlack,
                                cursor: 'pointer',
                                padding: '6px 8px',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'background 0.15s'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = COLORS.gray200;
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'none';
                              }}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '24px',
                background: COLORS.cartBackground
              }}>
                {/* Subtotal */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px'
                }}>
                  <span style={{
                    fontFamily: FONTS.mono,
                    fontWeight: '600',
                    fontSize: '12px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: COLORS.white
                  }}>
                    Subtotal
                  </span>
                  <span style={{
                    fontFamily: FONTS.mono,
                    fontWeight: '800',
                    fontSize: '20px',
                    color: COLORS.powderBlue
                  }}>
                    ${cartSubtotal.toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <button
                  style={{
                    width: '100%',
                    appearance: 'none',
                    border: `2px solid ${COLORS.powderBlue}`,
                    background: COLORS.powderBlue,
                    color: COLORS.cartBackground,
                    fontFamily: FONTS.mono,
                    fontWeight: '800',
                    fontSize: '13px',
                    lineHeight: '1',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    padding: '18px 20px',
                    borderRadius: '0',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    marginBottom: '12px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = COLORS.white;
                    e.currentTarget.style.borderColor = COLORS.white;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = COLORS.powderBlue;
                    e.currentTarget.style.borderColor = COLORS.powderBlue;
                  }}
                >
                  Proceed to Checkout
                </button>

                <div style={{
                  fontFamily: FONTS.serif,
                  fontSize: '12px',
                  textAlign: 'center',
                  color: COLORS.info
                }}>
                  Shipping & taxes calculated at checkout
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Image Zoom Overlay */}
      <Dialog open={isImageZoomed} onOpenChange={setIsImageZoomed}>
        <DialogContent 
          className="max-w-[98vw] max-h-[98vh] w-auto h-auto border-0 p-0 zoom-overlay-dialog"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            borderRadius: '0',
            border: 'none'
          }}
        >
          <DialogTitle className="sr-only">Zoomed Product Image</DialogTitle>
          <DialogDescription className="sr-only">
            Full size view of product image
          </DialogDescription>
          {quickViewProduct && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              maxHeight: '95vh',
              maxWidth: '95vw'
            }}>
              <ImageWithFallback
                src={getCurrentImage(quickViewProduct, currentImageIndex[quickViewProduct.id] || 0)}
                alt={quickViewProduct.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '90vh',
                  objectFit: 'contain',
                  cursor: 'zoom-out'
                }}
                onClick={() => setIsImageZoomed(false)}
              />
              <button
                onClick={() => setIsImageZoomed(false)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: COLORS.white,
                  border: 'none',
                  color: COLORS.almostBlack,
                  width: '40px',
                  height: '40px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = COLORS.powderBlue;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = COLORS.white;
                }}
                aria-label="Close zoom"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Preview Modal - TODO: Extract to component */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent 
          style={{
            maxWidth: '1280px',
            width: '95vw',
            maxHeight: '95vh',
            padding: '0',
            background: COLORS.almostBlack,
            border: `2px solid ${COLORS.powderBlue}`,
            borderRadius: '0',
            overflow: 'hidden'
          }}
        >
          <div style={{ padding: '20px', borderBottom: `1px solid ${COLORS.gray700}` }}>
            <DialogTitle style={{
              fontFamily: FONTS.mono,
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: COLORS.powderBlue,
              marginBottom: '8px'
            }}>
              Site Preview - 1200×1200 Frame
            </DialogTitle>
            <DialogDescription style={{
              fontFamily: FONTS.serif,
              fontSize: '12px',
              color: COLORS.gray500
            }}>
              Square format preview of the portfolio site
            </DialogDescription>
          </div>
          <div style={{
            width: '100%',
            height: 'calc(95vh - 120px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: COLORS.navyBlack,
            padding: '20px',
            overflow: 'auto'
          }}>
            <div style={{
              width: '1200px',
              height: '1200px',
              background: COLORS.background,
              border: `3px solid ${COLORS.gray600}`,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <div style={{
                transform: 'scale(0.85)',
                transformOrigin: 'top center',
                width: '100%',
                pointerEvents: 'none'
              }}>
                {/* Header Preview */}
                <div style={{
                  background: COLORS.navyBlack,
                  padding: '20px 40px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    maxWidth: '1400px',
                    margin: '0 auto'
                  }}>
                    <div style={{
                      color: COLORS.white,
                      fontFamily: FONTS.mono,
                      fontSize: '16px',
                      fontWeight: '700',
                      letterSpacing: '0.2em'
                    }}>
                      AUSTIN CARSON
                    </div>
                    <div style={{
                      display: 'flex',
                      gap: '20px',
                      color: '#f1f1f1',
                      fontFamily: FONTS.mono,
                      fontSize: '10px',
                      fontWeight: '600',
                      letterSpacing: '0.15em'
                    }}>
                      <span>HOME</span>
                      <span>ABOUT</span>
                      <span>CONTACT</span>
                      <span style={{ color: COLORS.powderBlue }}>PREVIEW</span>
                    </div>
                  </div>
                </div>

                {/* Hero Section */}
                <div style={{
                  background: COLORS.background,
                  padding: '60px 40px 40px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontFamily: FONTS.mono,
                    fontSize: '48px',
                    fontWeight: '800',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: COLORS.almostBlack,
                    marginBottom: '16px'
                  }}>
                    Mockup Design
                  </div>
                  <div style={{
                    fontFamily: FONTS.serif,
                    fontSize: '18px',
                    color: COLORS.gray600,
                    marginBottom: '32px'
                  }}>
                    Premium editorial portfolio system
                  </div>
                  <div style={{
                    display: 'flex',
                    gap: '12px',
                    justifyContent: 'center',
                    flexWrap: 'wrap'
                  }}>
                    {['All', 'Cardigans', 'Shirts', 'Pants', 'Cameos'].map((filter) => (
                      <div
                        key={filter}
                        style={{
                          padding: '10px 18px',
                          border: filter === 'All' ? `2px solid ${COLORS.almostBlack}` : `1px solid ${COLORS.gray400}`,
                          background: filter === 'All' ? COLORS.almostBlack : COLORS.white,
                          color: filter === 'All' ? COLORS.white : COLORS.almostBlack,
                          fontFamily: FONTS.mono,
                          fontSize: '11px',
                          fontWeight: '700',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {filter}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Cards Grid */}
                <div style={{
                  background: COLORS.background,
                  padding: '0 40px 40px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '24px',
                  maxWidth: '1400px',
                  margin: '0 auto'
                }}>
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      style={{
                        background: COLORS.white,
                        border: `1px solid ${COLORS.gray400}`,
                        boxShadow: '0 2px 0 rgba(0,0,0,0.04)'
                      }}
                    >
                      <div style={{
                        padding: '10px 14px',
                        borderBottom: `1px solid ${COLORS.gray300}`,
                        display: 'grid',
                        gridTemplateColumns: '60px 1fr auto',
                        gap: '10px',
                        alignItems: 'center',
                        fontSize: '10px',
                        fontFamily: FONTS.mono
                      }}>
                        <span style={{ color: COLORS.gray600, fontWeight: '700' }}>00{i}</span>
                        <span style={{ fontWeight: '800', color: COLORS.almostBlack }}>PRODUCT {i}</span>
                        <span style={{ fontWeight: '800', fontSize: '16px' }}>$119</span>
                      </div>
                      <div style={{
                        height: '200px',
                        background: COLORS.gray200,
                        borderTop: `1px solid ${COLORS.gray300}`,
                        borderBottom: `1px solid ${COLORS.gray300}`
                      }} />
                      <div style={{
                        padding: '10px 14px',
                        borderTop: `1px solid ${COLORS.gray300}`,
                        background: COLORS.gray100,
                        fontSize: '9px',
                        color: COLORS.gray600,
                        fontFamily: FONTS.mono
                      }}>
                        SN LOC-00{i}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div style={{
                  background: COLORS.navyBlack,
                  padding: '40px',
                  marginTop: '40px',
                  borderTop: `1px solid ${COLORS.gray700}`
                }}>
                  <div style={{
                    textAlign: 'center',
                    color: COLORS.gray600,
                    fontFamily: FONTS.mono,
                    fontSize: '10px',
                    letterSpacing: '0.08em'
                  }}>
                    © 2025 AUSTIN CARSON. Crafted with Sora & Figma
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Footer - TODO: Extract to component */}
      <footer style={{
        background: COLORS.navyBlack,
        borderTop: `2px solid ${COLORS.powderBlue}`,
        color: '#f1f1f1',
        marginTop: '80px'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '60px 40px 40px'
        }}>
          {/* Main Footer Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '48px',
            marginBottom: '48px'
          }}>
            {/* Brand Column */}
            <div>
              <h3 style={{
                margin: '0 0 20px 0',
                fontFamily: '"Courier New", Courier, monospace',
                fontWeight: '400',
                fontSize: '24px',
                lineHeight: '1',
                letterSpacing: '0.02em',
                color: COLORS.white
              }}>
                AUSTIN CARSON
              </h3>
              <p style={{
                margin: '0 0 16px 0',
                fontFamily: FONTS.serif,
                fontSize: '14px',
                lineHeight: '1.6',
                color: COLORS.gray500
              }}>
                Premium clothing mockups and artisan pieces. Images and page crafted using Sora and Figma since 2025.
              </p>
              <div style={{
                fontFamily: FONTS.mono,
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: COLORS.powderBlue,
                fontWeight: '700'
              }}>
                Est. 2025
              </div>
            </div>

            {/* Shop Column */}
            <div>
              <h4 style={{
                margin: '0 0 20px 0',
                fontFamily: FONTS.mono,
                fontWeight: '700',
                fontSize: '12px',
                lineHeight: '1',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.white
              }}>
                Shop
              </h4>
              <nav style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                {['All Products', 'Cardigans', 'Pants', 'Cameos', 'New Arrivals', 'Bestsellers'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontFamily: FONTS.serif,
                      fontSize: '14px',
                      color: COLORS.gray500,
                      textDecoration: 'none',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                    onMouseLeave={(e) => e.currentTarget.style.color = COLORS.gray500}
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>

            {/* About Column */}
            <div>
              <h4 style={{
                margin: '0 0 20px 0',
                fontFamily: FONTS.mono,
                fontWeight: '700',
                fontSize: '12px',
                lineHeight: '1',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.white
              }}>
                About
              </h4>
              <nav style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                {['Our Story', 'Craftsmanship', 'Sustainability', 'Contact Us', 'Stores'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontFamily: FONTS.serif,
                      fontSize: '14px',
                      color: COLORS.gray500,
                      textDecoration: 'none',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                    onMouseLeave={(e) => e.currentTarget.style.color = COLORS.gray500}
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>

            {/* Customer Service Column */}
            <div>
              <h4 style={{
                margin: '0 0 20px 0',
                fontFamily: FONTS.mono,
                fontWeight: '700',
                fontSize: '12px',
                lineHeight: '1',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: COLORS.white
              }}>
                Customer Service
              </h4>
              <nav style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                {['Shipping Info', 'Returns & Exchanges', 'Size Guide', 'Care Instructions', 'FAQ', 'Track Order'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontFamily: FONTS.serif,
                      fontSize: '14px',
                      color: COLORS.gray500,
                      textDecoration: 'none',
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                    onMouseLeave={(e) => e.currentTarget.style.color = COLORS.gray500}
                  >
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Newsletter Section */}
          <div style={{
            padding: '32px',
            background: COLORS.almostBlack,
            border: `1px solid ${COLORS.gray700}`,
            marginBottom: '48px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '24px',
              alignItems: 'center'
            }}
            className="newsletter-responsive">
              <div>
                <h4 style={{
                  margin: '0 0 8px 0',
                  fontFamily: FONTS.mono,
                  fontWeight: '700',
                  fontSize: '13px',
                  lineHeight: '1',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: COLORS.white
                }}>
                  Join Our Newsletter
                </h4>
                <p style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: '14px',
                  color: COLORS.gray500
                }}>
                  Subscribe for exclusive offers and product updates
                </p>
              </div>
              <div style={{
                display: 'flex',
                gap: '0',
                minWidth: '320px'
              }}
              className="newsletter-form">
                <input
                  type="email"
                  placeholder="your@email.com"
                  style={{
                    flex: 1,
                    padding: '14px 16px',
                    border: `1px solid ${COLORS.gray700}`,
                    borderRight: 'none',
                    background: COLORS.navyBlack,
                    color: COLORS.white,
                    fontFamily: FONTS.mono,
                    fontSize: '13px',
                    outline: 'none'
                  }}
                />
                <button
                  style={{
                    padding: '14px 24px',
                    border: `1px solid ${COLORS.powderBlue}`,
                    background: COLORS.powderBlue,
                    color: COLORS.cartBackground,
                    fontFamily: FONTS.mono,
                    fontWeight: '800',
                    fontSize: '11px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = COLORS.white;
                    e.currentTarget.style.borderColor = COLORS.white;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = COLORS.powderBlue;
                    e.currentTarget.style.borderColor = COLORS.powderBlue;
                  }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '24px',
            alignItems: 'center',
            paddingTop: '32px',
            borderTop: `1px solid ${COLORS.gray700}`
          }}
          className="footer-bottom">
            <div style={{
              fontFamily: FONTS.mono,
              fontSize: '11px',
              color: COLORS.gray600,
              letterSpacing: '0.08em'
            }}>
              © 2025 AUSTIN CARSON. All rights reserved. Handcrafted with care.
            </div>
            <div style={{
              display: 'flex',
              gap: '24px',
              alignItems: 'center'
            }}>
              {['Privacy', 'Terms', 'Accessibility'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: '11px',
                    color: COLORS.gray500,
                    textDecoration: 'none',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = COLORS.powderBlue}
                  onMouseLeave={(e) => e.currentTarget.style.color = COLORS.gray500}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* ========================================
          STYLES
          ======================================== */}
      <style>{`
        /* Hide default dialog close buttons */
        [data-slot="dialog-content"] > button[data-slot="dialog-close"] {
          display: none;
        }
        
        /* Hide close button on zoom overlay only */}
        .zoom-overlay-dialog > button[data-slot="dialog-close"] {
          display: none !important;
        }
        
        /* Responsive Styles */
        @media (max-width: 980px) {
          .pc-body-responsive {
            grid-template-columns: 1fr !important;
          }
          .pc-body-responsive > div:first-child {
            border-right: none !important;
          }
          .pc-body-responsive > figure {
            min-height: 300px;
            border-left: none !important;
            border-top: 1px solid #e6e6e6;
          }
          .pc-actions-responsive {
            border-left: none !important;
            grid-auto-flow: column !important;
            grid-auto-columns: 42px !important;
            justify-content: start !important;
          }
          .quick-view-body {
            grid-template-columns: 1fr !important;
          }
          .quick-view-body > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid #e6e6e6;
          }
          .newsletter-responsive {
            grid-template-columns: 1fr !important;
          }
          .newsletter-form {
            min-width: auto !important;
          }
          .footer-bottom {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .footer-bottom > div:last-child {
            justify-content: center;
          }
        }
        
        /* Font Smoothing */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
      
      {/* Toast Notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: COLORS.almostBlack,
            color: COLORS.white,
            border: `1px solid ${COLORS.gray700}`,
            borderRadius: '0',
            padding: '14px 18px',
          },
        }}
        closeButton
      />
    </div>
  );
}
