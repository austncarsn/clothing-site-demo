import { ImageWithFallback } from './components/figma/ImageWithFallback';
import imgIvory from 'figma:asset/083a1c769f8bd49dbc4ce7de839b9fdc4c352a24.png';
import imgSageFront from 'figma:asset/010c2c6356a80e7b2547de356c9c12e80e7e29fd.png';
import imgSageBack from 'figma:asset/7bd5b11e05573a5539b71cfde796b072372e58b2.png';
import imgForestGreen from 'figma:asset/241cc21a0e4ad50387a21d454bef882ea5a27884.png';
import imgVibrantGreen from 'figma:asset/b3e62da76d176ef3e3f67fc23d95faea676962e5.png';
import imgCoralGradient from 'figma:asset/cdb142026825c08c622d5e063317b7026009bb4c.png';
import imgPowderFront from 'figma:asset/11317b372b093b11a2dbaf75e6ca1d7bf1defd96.png';
import imgPowderBack from 'figma:asset/f07d5b4f23b3015c87615f8c892a5a772255c6fd.png';
import imgTeal from 'figma:asset/09fc894c48e7262e8c291e71b500033742d94761.png';
import imgPowderCardigan from 'figma:asset/943ff8c362746bd205ef39ce40cf49738af97591.png';
import imgCameoCardigan from 'figma:asset/fb96870a4716e5ca712eccd6590081b8e07fc355.png';
import imgBlackBase from 'figma:asset/cddaeb6df1b48baed1cbeca00ec8eece4056c759.png';
import imgLeatherCardigan from 'figma:asset/ff4ce9be86c46a8021fb6d00a5b02516cf710ef9.png';
import imgFootballCardigan from 'figma:asset/d40fbda0d6d493a5eee62142d809f4c608c83287.png';
import imgBlackWideLeg from 'figma:asset/d954e07f23b9ce4c44f70e72512dbf3b36b540c8.png';
import imgIvoryWideLeg from 'figma:asset/c1e55831161d93c3a6965b77a6f8a6b1ae6a591b.png';
import imgPowderStraightLeg from 'figma:asset/9ceb49e596ce5b81a00b5ad2ef96c115503ccf60.png';
import imgPantsModel from 'figma:asset/29a1ea0607124b0e3f26274aec4c400659d786fc.png';
import imgPantsModel2 from 'figma:asset/235bec3da5dd3938fafae1f755db59789fd571fd.png';
import imgLadyPortrait from 'figma:asset/8c65ea7910b84d169525ac6fe6722f378315f26a.png';
import imgFloralRelief from 'figma:asset/9852062dc33b199fc5a0419f7179a84765b0571c.png';
import imgClassicalBust from 'figma:asset/5521f773214b720235b99d0b03abee400424862e.png';
import imgChromeFrame from 'figma:asset/af3a57071e3e767a17c2b7b589c1e24c1fb5f1e7.png';
import imgOrnateFloral from 'figma:asset/402f2982c38f9461c0b48a965ed93d73cfff7754.png';
import imgTulipRelief from 'figma:asset/ab64faf48917e403991f79b371f8fd23ee16b1de.png';
import imgGrecianFigure from 'figma:asset/6f947df5feadb735e518329b5a8f5ee96fe73087.png';
import imgDaisyPin from 'figma:asset/4491c8d427268bccbc03250d6ba2ae84c6855a2b.png';
import { useState, useEffect } from 'react';
import { Heart, Share2, Maximize2, Plus, Minus, Trash2, ZoomIn, ChevronRight, Check, ShoppingCart, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './components/ui/sheet';
import { toast, Toaster } from 'sonner@2.0.3';
import { Navigation } from './components/Navigation';
import { SkipLink } from './components/SkipLink';
import ProductCardPremium from './components/ProductCardPremium';
import { QuickViewDialog } from './components/QuickViewDialog';

interface Product {
  id: number;
  sku: string;
  serial: string;
  title: string;
  name: string;
  subtitle: string;
  price: string;
  imageUrl: string;
  category: string;
  badges: string[];
  color: string;
  colorHex: string;
  shippingNote: string;
  alternateImages?: Array<{ url: string; label: string }>;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [addedToCart, setAddedToCart] = useState<Set<number>>(new Set());
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<Record<number, number>>({});
  const [isImageZoomed, setIsImageZoomed] = useState<boolean>(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);

  const products: Product[] = [
    {
      id: 1,
      sku: 'LOC-001',
      serial: '001',
      title: 'Ivory Crewneck',
      name: 'Warm ivory, classic fit',
      subtitle: 'Soft handle, double-needle hem, timeless essential. Made in small batches.',
      price: '$119',
      imageUrl: imgIvory,
      category: 'Cardigans',
      badges: ['NEW', 'Bestseller'],
      color: 'Ivory',
      colorHex: '#f4f1e8',
      shippingNote: 'Free shipping over $75'
    },
    {
      id: 2,
      sku: 'LOC-002',
      serial: '002',
      title: 'Sage Crewneck',
      name: 'Soft sage, relaxed fit',
      subtitle: 'Midweight cotton blend, reinforced placket, matte hardware.',
      price: '$139',
      imageUrl: imgSageFront,
      category: 'Cardigans',
      badges: ['Restock'],
      color: 'Sage',
      colorHex: '#8fa888',
      shippingNote: 'Carbon-neutral delivery',
      alternateImages: [
        { url: imgSageBack, label: 'Back' }
      ]
    },
    {
      id: 4,
      sku: 'LOC-004',
      serial: '004',
      title: 'Vibrant Green Crewneck',
      name: 'Bright green, modern fit',
      subtitle: 'Fine gauge knit, contemporary styling, bold color.',
      price: '$149',
      imageUrl: imgVibrantGreen,
      category: 'Cardigans',
      badges: ['NEW'],
      color: 'Vibrant Green',
      colorHex: '#4CAF50',
      shippingNote: 'Express shipping available'
    },
    {
      id: 5,
      sku: 'LOC-005',
      serial: '005',
      title: 'Coral Gradient Sweater',
      name: 'Gradient coral, unique dye',
      subtitle: 'Premium merino, artisan dyed, designed for layering.',
      price: '$169',
      imageUrl: imgCoralGradient,
      category: 'Cardigans',
      badges: ['Premium'],
      color: 'Coral',
      colorHex: '#FF7F50',
      shippingNote: 'Gift wrapping included'
    },
    {
      id: 6,
      sku: 'LOC-006',
      serial: '006',
      title: 'Powder Blue Crewneck',
      name: 'Light powder blue, oversized',
      subtitle: 'Heavy gauge cotton, dropped shoulders, roomy pockets.',
      price: '$149',
      imageUrl: imgPowderFront,
      category: 'Cardigans',
      badges: ['Bestseller'],
      color: 'Powder Blue',
      colorHex: '#ADC7EA',
      shippingNote: 'Limited stock remaining',
      alternateImages: [
        { url: imgPowderBack, label: 'Back' }
      ]
    },
    {
      id: 7,
      sku: 'LOC-007',
      serial: '007',
      title: 'Teal Crewneck',
      name: 'Rich teal, slim fit',
      subtitle: 'Superfine merino, seamless construction, modern color.',
      price: '$159',
      imageUrl: imgTeal,
      category: 'Cardigans',
      badges: ['NEW', 'Premium'],
      color: 'Teal',
      colorHex: '#008080',
      shippingNote: 'Made to order'
    },
    {
      id: 8,
      sku: 'LOC-008',
      serial: '008',
      title: 'Powder Blue Cardigan',
      name: 'Sky blue, button-front cardigan',
      subtitle: 'Heirloom quality, hand-finished, classic cardigan style.',
      price: '$179',
      imageUrl: imgPowderCardigan,
      category: 'Cardigans',
      badges: ['Limited', 'Heritage'],
      color: 'Sky Blue',
      colorHex: '#87CEEB',
      shippingNote: 'Artisan crafted'
    },
    {
      id: 9,
      sku: 'LOC-009',
      serial: '009',
      title: 'Cameo Cardigan',
      name: 'Slate blue, cameo detail',
      subtitle: 'Organic cotton, enzyme washed, vintage-inspired cameo.',
      price: '$189',
      imageUrl: imgCameoCardigan,
      category: 'Cardigans',
      badges: ['Sustainable'],
      color: 'Slate',
      colorHex: '#6B7B8C',
      shippingNote: 'Eco-friendly packaging'
    },
    {
      id: 10,
      sku: 'LOC-010',
      serial: '010',
      title: 'Black Base Cardigan',
      name: 'Midnight black, textured knit',
      subtitle: 'Alpaca blend, ribbed collar, contemporary silhouette.',
      price: '$199',
      imageUrl: imgBlackBase,
      category: 'Cardigans',
      badges: ['Premium', 'NEW'],
      color: 'Black',
      colorHex: '#1a1a1a',
      shippingNote: 'Luxury packaging'
    },
    {
      id: 11,
      sku: 'LOC-011',
      serial: '011',
      title: 'Leather "C" Cardigan',
      name: 'Black with leather patch, varsity',
      subtitle: 'Wool blend, genuine leather C patch, athletic heritage.',
      price: '$249',
      imageUrl: imgLeatherCardigan,
      category: 'Cardigans',
      badges: ['Bestseller', 'Heritage'],
      color: 'Black',
      colorHex: '#1a1a1a',
      shippingNote: 'Handcrafted details'
    },
    {
      id: 12,
      sku: 'LOC-012',
      serial: '012',
      title: 'Football Patch Cardigan',
      name: 'Tan with textured C patch',
      subtitle: 'Football-textured leather patch, vintage-inspired design.',
      price: '$259',
      imageUrl: imgFootballCardigan,
      category: 'Cardigans',
      badges: ['Limited', 'Bestseller'],
      color: 'Tan',
      colorHex: '#d2b48c',
      shippingNote: 'Collector\'s edition'
    },
    {
      id: 13,
      sku: 'LOC-013',
      serial: '013',
      title: 'Black Wide Leg',
      name: 'Deep black, relaxed fit',
      subtitle: 'High waist, flowing silhouette, premium wool blend. Perfect drape.',
      price: '$159',
      imageUrl: imgBlackWideLeg,
      category: 'Pants',
      badges: ['NEW', 'Essential'],
      color: 'Black',
      colorHex: '#0f0f10',
      shippingNote: 'Ready to ship',
      alternateImages: [
        { url: imgPantsModel, label: 'Styled' }
      ]
    },
    {
      id: 14,
      sku: 'LOC-014',
      serial: '014',
      title: 'Ivory Wide Leg',
      name: 'Warm ivory, wide silhouette',
      subtitle: 'Elegant wide leg, clean lines, structured yet comfortable.',
      price: '$159',
      imageUrl: imgIvoryWideLeg,
      category: 'Pants',
      badges: ['Bestseller', 'Essential'],
      color: 'Ivory',
      colorHex: '#f5f0e8',
      shippingNote: 'Fast shipping',
      alternateImages: [
        { url: imgPantsModel2, label: 'Styled' }
      ]
    },
    {
      id: 15,
      sku: 'LOC-015',
      serial: '015',
      title: 'Powder Straight Leg',
      name: 'Soft powder blue, tailored',
      subtitle: 'Classic straight cut, refined details, versatile everyday piece.',
      price: '$149',
      imageUrl: imgPowderStraightLeg,
      category: 'Pants',
      badges: ['NEW', 'Limited'],
      color: 'Powder Blue',
      colorHex: '#ADC7EA',
      shippingNote: 'Ships in 2-3 days'
    },
    {
      id: 16,
      sku: 'LOC-016',
      serial: '016',
      title: 'Lady Portrait No.001',
      name: 'Ivory cameo, classic portrait',
      subtitle: 'Handcrafted excellence since 1975. Each piece meticulously crafted with timeless elegance.',
      price: '$245',
      imageUrl: imgLadyPortrait,
      category: 'Cameos',
      badges: ['Bestseller', 'Heritage'],
      color: 'Ivory',
      colorHex: '#f4f1e8',
      shippingNote: 'Artisan crafted'
    },
    {
      id: 17,
      sku: 'LOC-017',
      serial: '017',
      title: 'Floral Relief No.002',
      name: 'Classic ivory, botanical relief',
      subtitle: 'Delicate floral detailing, raised relief technique, vintage-inspired artistry.',
      price: '$195',
      imageUrl: imgFloralRelief,
      category: 'Cameos',
      badges: ['NEW'],
      color: 'Classic Ivory',
      colorHex: '#faf9f6',
      shippingNote: 'Ships in 3-5 days'
    },
    {
      id: 18,
      sku: 'LOC-018',
      serial: '018',
      title: 'Classical Bust No.004',
      name: 'Aged ivory, Greco-Roman bust',
      subtitle: 'Museum-quality reproduction, classical proportions, heirloom-grade craftsmanship.',
      price: '$325',
      imageUrl: imgClassicalBust,
      category: 'Cameos',
      badges: ['Premium', 'Limited'],
      color: 'Aged Ivory',
      colorHex: '#e8e4d8',
      shippingNote: 'Luxury packaging'
    },
    {
      id: 19,
      sku: 'LOC-019',
      serial: '019',
      title: 'Chrome Frame No.005',
      name: 'Polished chrome, modern frame',
      subtitle: 'Contemporary metalwork meets classic cameo art. Bold statement piece.',
      price: '$345',
      imageUrl: imgChromeFrame,
      category: 'Cameos',
      badges: ['Premium', 'NEW'],
      color: 'Polished Chrome',
      colorHex: '#c0c0c0',
      shippingNote: 'Free shipping'
    },
    {
      id: 20,
      sku: 'LOC-020',
      serial: '020',
      title: 'Ornate Floral No.006',
      name: 'Antique white, baroque floral',
      subtitle: 'Intricate baroque-inspired florals, ornamental detailing, museum archival.',
      price: '$215',
      imageUrl: imgOrnateFloral,
      category: 'Cameos',
      badges: ['Bestseller'],
      color: 'Antique White',
      colorHex: '#faebd7',
      shippingNote: 'Gift wrapping included'
    },
    {
      id: 21,
      sku: 'LOC-021',
      serial: '021',
      title: 'Tulip Relief No.007',
      name: 'Classic ivory, Dutch tulip motif',
      subtitle: 'Dutch-inspired tulip design, subtle relief work, elegant simplicity.',
      price: '$185',
      imageUrl: imgTulipRelief,
      category: 'Cameos',
      badges: ['NEW', 'Essential'],
      color: 'Classic Ivory',
      colorHex: '#faf9f6',
      shippingNote: 'Ready to ship'
    },
    {
      id: 22,
      sku: 'LOC-022',
      serial: '022',
      title: 'Grecian Figure No.008',
      name: 'Vintage white, neoclassical figure',
      subtitle: 'Neoclassical sculpture motif, vintage patina, collector\'s piece.',
      price: '$295',
      imageUrl: imgGrecianFigure,
      category: 'Cameos',
      badges: ['Premium', 'Heritage'],
      color: 'Vintage White',
      colorHex: '#f5f5dc',
      shippingNote: 'Collector\'s edition'
    },
    {
      id: 23,
      sku: 'LOC-023',
      serial: '023',
      title: 'Daisy Pin No.009',
      name: 'Gold plated, daisy brooch',
      subtitle: 'Delicate daisy design, 18k gold plating, wearable art piece.',
      price: '$165',
      imageUrl: imgDaisyPin,
      category: 'Cameos',
      badges: ['NEW', 'Bestseller'],
      color: 'Gold Plated',
      colorHex: '#ffd700',
      shippingNote: 'Fast shipping'
    }
  ];

  const filteredProducts = selectedFilter === 'All' 
    ? products 
    : products.filter(p => p.category === selectedFilter);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.product.price.replace('$', ''));
    return sum + (price * item.quantity);
  }, 0);

  const handleAddToCart = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setAddedToCart(prev => new Set(prev).add(productId));
    
    const existingItem = cartItems.find(item => item.product.id === productId);
    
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

    // Toast notification
    toast.success(existingItem ? 'Quantity updated!' : 'Added to cart!', {
      description: `${product.title} • ${product.price}`,
      duration: 2000,
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        letterSpacing: '0.02em',
      }
    });

    setTimeout(() => {
      setAddedToCart(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 900);
  };

  const handleUpdateQuantity = (productId: number, change: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
    });
  };

  const handleRemoveFromCart = (productId: number) => {
    const product = products.find(p => p.id === productId);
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
  };

  const toggleProductImage = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product?.alternateImages || product.alternateImages.length === 0) return;

    setCurrentImageIndex(prev => {
      const current = prev[productId] || 0;
      const maxIndex = product.alternateImages!.length;
      return {
        ...prev,
        [productId]: (current + 1) % (maxIndex + 1)
      };
    });
  };

  const getCurrentImage = (product: Product) => {
    const index = currentImageIndex[product.id] || 0;
    if (index === 0) return product.imageUrl;
    return product.alternateImages?.[index - 1]?.url || product.imageUrl;
  };

  const getCurrentImageLabel = (product: Product) => {
    const index = currentImageIndex[product.id] || 0;
    if (index === 0) return 'Product';
    return product.alternateImages?.[index - 1]?.label || 'Product';
  };

  return (
    <>
      <SkipLink />
      
      <div style={{
        minHeight: '100vh',
        background: '#F2F0EF',
        color: '#0f0f10'
      }}>
        <Navigation
          cartCount={cartCount}
          onCartOpen={() => setIsCartOpen(true)}
          onPreviewOpen={() => setIsPreviewOpen(true)}
          currentPage="home"
        />

        <main id="main-content" style={{
        maxWidth: '1180px',
        margin: '28px auto 80px',
        padding: '0 16px'
      }}>
        {/* Subheader */}
        <header style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          alignItems: 'end',
          color: '#0f0f10',
          marginBottom: '18px',
          paddingTop: '16px'
        }}>
          <h1 style={{
            margin: 0,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            fontWeight: '700',
            fontSize: '14px',
            lineHeight: '1.1',
            letterSpacing: '0.18em',
            textTransform: 'uppercase'
          }}>
            Product Registry // Mockup Design
          </h1>
          <nav style={{ display: 'flex', gap: '8px' }}>
            {['All', 'Cardigans', 'Pants', 'Cameos', 'Shirts'].map((filter) => {
              const isActive = selectedFilter === filter;
              const isAvailable = filter === 'All' || filter === 'Cardigans' || filter === 'Pants' || filter === 'Cameos';
              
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
                    border: isActive ? '2px solid #ADC7EA' : '1px solid rgba(0,0,0,0.15)',
                    color: isActive ? '#0f0f10' : '#666',
                    background: isActive ? '#ADC7EA' : 'transparent',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: '700',
                    fontSize: '11px',
                    lineHeight: '1',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    cursor: isAvailable ? 'pointer' : 'not-allowed',
                    opacity: isAvailable ? 1 : 0.5,
                    transition: 'all var(--transition-fast)',
                    boxShadow: isActive ? '0 2px 6px rgba(173, 199, 234, 0.3)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (isAvailable && !isActive) {
                      e.currentTarget.style.borderColor = 'rgba(173, 199, 234, 0.8)';
                      e.currentTarget.style.color = '#0f0f10';
                      e.currentTarget.style.background = 'rgba(173, 199, 234, 0.15)';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = 'rgba(0,0,0,0.15)';
                      e.currentTarget.style.color = '#666';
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(480px, 100%), 1fr))',
          gap: '24px'
        }}>
          {filteredProducts.map((product) => (
            <ProductCardPremium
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

      {/* Quick View Modal */}
      {/* Quick View Dialog */}
      <QuickViewDialog
        product={quickViewProduct}
        currentImage={quickViewProduct ? getCurrentImage(quickViewProduct) : ''}
        imageLabel={quickViewProduct ? getCurrentImageLabel(quickViewProduct) : ''}
        onClose={() => {
          setQuickViewProduct(null);
          setIsImageZoomed(false);
        }}
        onAddToCart={handleAddToCart}
        onToggleImage={toggleProductImage}
        onZoomImage={() => setIsImageZoomed(true)}
      />

      {/* Cart Drawer */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent 
          side="right"
          className="w-full sm:w-[480px] p-0 border-0"
          style={{
            background: '#0a0b0c',
            borderLeft: '2px solid #ADC7EA'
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
                fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                fontWeight: '800',
                fontSize: '14px',
                lineHeight: '1',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#ffffff'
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
                  color: '#888',
                  fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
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
                        background: '#ffffff',
                        border: '1px solid #e6e6e6',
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
                          background: '#f5f5f5',
                          display: 'grid',
                          placeItems: 'center',
                          border: '1px solid #e6e6e6'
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
                            fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                            fontWeight: '800',
                            fontSize: '12px',
                            lineHeight: '1.2',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            color: '#0f0f10'
                          }}>
                            {item.product.title}
                          </h3>
                          <div style={{
                            fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                            fontSize: '11px',
                            color: '#666',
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
                            fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                            fontWeight: '800',
                            fontSize: '14px',
                            color: '#0f0f10'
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
                              color: '#999',
                              cursor: 'pointer',
                              padding: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#ff4444'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0',
                            border: '1px solid #e6e6e6',
                            background: '#ffffff'
                          }}>
                            <button
                              onClick={() => handleUpdateQuantity(item.product.id, -1)}
                              disabled={item.quantity <= 1}
                              style={{
                                background: 'none',
                                border: 'none',
                                borderRight: '1px solid #e6e6e6',
                                color: item.quantity <= 1 ? '#ccc' : '#0f0f10',
                                cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer',
                                padding: '6px 8px',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'background 0.15s'
                              }}
                              onMouseEnter={(e) => {
                                if (item.quantity > 1) {
                                  e.currentTarget.style.background = '#f5f5f5';
                                }
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'none';
                              }}
                            >
                              <Minus size={14} />
                            </button>
                            <span style={{
                              fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                              fontWeight: '700',
                              fontSize: '13px',
                              minWidth: '32px',
                              textAlign: 'center',
                              color: '#0f0f10'
                            }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleUpdateQuantity(item.product.id, 1)}
                              style={{
                                background: 'none',
                                border: 'none',
                                borderLeft: '1px solid #e6e6e6',
                                color: '#0f0f10',
                                cursor: 'pointer',
                                padding: '6px 8px',
                                display: 'flex',
                                alignItems: 'center',
                                transition: 'background 0.15s'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = '#f5f5f5';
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
                background: '#0a0b0c'
              }}>
                {/* Subtotal */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px'
                }}>
                  <span style={{
                    fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                    fontWeight: '600',
                    fontSize: '12px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#ffffff'
                  }}>
                    Subtotal
                  </span>
                  <span style={{
                    fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                    fontWeight: '800',
                    fontSize: '20px',
                    color: '#ADC7EA'
                  }}>
                    ${cartSubtotal.toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <button
                  style={{
                    width: '100%',
                    appearance: 'none',
                    border: '2px solid #ADC7EA',
                    background: '#ADC7EA',
                    color: '#0a0b0c',
                    fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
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
                    e.currentTarget.style.background = '#ffffff';
                    e.currentTarget.style.borderColor = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#ADC7EA';
                    e.currentTarget.style.borderColor = '#ADC7EA';
                  }}
                >
                  Proceed to Checkout
                </button>

                <div style={{
                  fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
                  fontSize: '12px',
                  textAlign: 'center',
                  color: '#888'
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
                src={getCurrentImage(quickViewProduct)}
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
                  background: '#ffffff',
                  border: 'none',
                  color: '#0f0f10',
                  width: '40px',
                  height: '40px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#ADC7EA';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#ffffff';
                }}
                aria-label="Close zoom"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer style={{
        background: '#F2F0EF',
        borderTop: '1px solid #E4E2DE',
        color: '#101316',
        marginTop: '80px'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '60px 40px',
          textAlign: 'center'
        }}>
          {/* Project Purpose Statement */}
          <div style={{
            maxWidth: '680px',
            margin: '0 auto'
          }}>
            <h3 style={{
              margin: '0 0 24px 0',
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: '700',
              fontSize: 'clamp(20px, 3vw, 28px)',
              lineHeight: '1.3',
              letterSpacing: '-0.01em',
              color: '#101316'
            }}>
              Premium Editorial Portfolio
            </h3>
            <p style={{
              margin: '0 0 32px 0',
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: '400',
              fontSize: '16px',
              lineHeight: '1.7',
              color: '#6B7280'
            }}>
              A clothing mockup design project showcasing modular product systems with interactive cart functionality, responsive layouts, and modern web design patterns. Built with React, TypeScript, and Tailwind CSS.
            </p>
            
            {/* Project Details */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '20px',
              padding: '20px 32px',
              background: '#FFFFFF',
              border: '1px solid #E4E2DE',
              borderRadius: '4px',
              marginBottom: '40px'
            }}>
              <div style={{
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: '500',
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#ADC7EA'
              }}>
                Design Mockup Project
              </div>
              <div style={{
                width: '1px',
                height: '16px',
                background: '#E4E2DE'
              }} />
              <div style={{
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: '500',
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#6B7280'
              }}>
                Est. 2025
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div style={{
            paddingTop: '32px',
            borderTop: '1px solid #E4E2DE',
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: '400',
            fontSize: '13px',
            color: '#9CA3AF',
            letterSpacing: '0.02em'
          }}>
            © 2025 Premium Editorial Portfolio — Mockup Design Project
          </div>
        </div>
      </footer>

      <style>{`
        /* Hide default dialog close buttons - we provide custom ones */
        [data-slot="dialog-content"] > button[data-slot="dialog-close"] {
          display: none;
        }
        
        /* Hide default close button on zoom overlay only */
        .zoom-overlay-dialog > button[data-slot="dialog-close"] {
          display: none !important;
        }
        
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
        
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
      
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0f0f10',
            color: '#ffffff',
            border: '1px solid #333',
            borderRadius: '0',
            padding: '14px 18px',
          },
        }}
        closeButton
      />

      {/* Preview Modal */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent 
          style={{
            maxWidth: '1280px',
            width: '95vw',
            maxHeight: '95vh',
            padding: '0',
            background: '#0f0f10',
            border: '2px solid #ADC7EA',
            borderRadius: '0',
            overflow: 'hidden'
          }}
        >
          <div style={{ padding: '20px', borderBottom: '1px solid #333' }}>
            <DialogTitle style={{
              fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
              fontWeight: '700',
              fontSize: '14px',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#ADC7EA',
              marginBottom: '8px'
            }}>
              Site Preview - 1200×1200 Frame
            </DialogTitle>
            <DialogDescription style={{
              fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
              fontSize: '12px',
              color: '#999'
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
            background: '#1a1a1a',
            padding: '20px',
            overflow: 'auto'
          }}>
            <div style={{
              width: '1200px',
              height: '1200px',
              background: '#F2F0EF',
              border: '3px solid #666',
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
                  background: '#1a1a1a',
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
                      color: '#ffffff',
                      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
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
                      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                      fontSize: '10px',
                      fontWeight: '600',
                      letterSpacing: '0.15em'
                    }}>
                      <span>HOME</span>
                      <span>ABOUT</span>
                      <span>CONTACT</span>
                      <span style={{ color: '#ADC7EA' }}>PREVIEW</span>
                    </div>
                  </div>
                </div>

                {/* Hero Section */}
                <div style={{
                  background: '#F2F0EF',
                  padding: '60px 40px 40px',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                    fontSize: '48px',
                    fontWeight: '800',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#0f0f10',
                    marginBottom: '16px'
                  }}>
                    Mockup Design
                  </div>
                  <div style={{
                    fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
                    fontSize: '18px',
                    color: '#666',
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
                          border: filter === 'All' ? '2px solid #0f0f10' : '1px solid #d9d9d9',
                          background: filter === 'All' ? '#0f0f10' : '#ffffff',
                          color: filter === 'All' ? '#ffffff' : '#0f0f10',
                          fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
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
                  background: '#F2F0EF',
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
                        background: '#ffffff',
                        border: '1px solid #d9d9d9',
                        boxShadow: '0 2px 0 rgba(0,0,0,0.04)'
                      }}
                    >
                      <div style={{
                        padding: '10px 14px',
                        borderBottom: '1px solid #e6e6e6',
                        display: 'grid',
                        gridTemplateColumns: '60px 1fr auto',
                        gap: '10px',
                        alignItems: 'center',
                        fontSize: '10px',
                        fontFamily: 'ui-monospace, Menlo, Consolas, monospace'
                      }}>
                        <span style={{ color: '#666', fontWeight: '700' }}>00{i}</span>
                        <span style={{ fontWeight: '800', color: '#0f0f10' }}>PRODUCT {i}</span>
                        <span style={{ fontWeight: '800', fontSize: '16px' }}>$119</span>
                      </div>
                      <div style={{
                        height: '200px',
                        background: '#f5f5f5',
                        borderTop: '1px solid #e6e6e6',
                        borderBottom: '1px solid #e6e6e6'
                      }} />
                      <div style={{
                        padding: '10px 14px',
                        borderTop: '1px solid #e6e6e6',
                        background: '#fafafa',
                        fontSize: '9px',
                        color: '#666',
                        fontFamily: 'ui-monospace, Menlo, Consolas, monospace'
                      }}>
                        SN LOC-00{i}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div style={{
                  background: '#1a1a1a',
                  padding: '40px',
                  marginTop: '40px',
                  borderTop: '1px solid #333'
                }}>
                  <div style={{
                    textAlign: 'center',
                    color: '#666',
                    fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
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
      </div>

      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#ffffff',
            border: '1px solid #ADC7EA',
            fontFamily: 'var(--font-mono)',
            fontSize: '12px',
            letterSpacing: '0.02em',
          }
        }}
        closeButton
      />
    </>
  );
}
