/**
 * ProductCard Component
 * Displays individual product information in a receipt/ticket-style card
 * Memoized to prevent unnecessary re-renders
 */

import React, { memo } from 'react';
import { ShoppingCart, Maximize2, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { COLORS, FONTS } from './constants';
import { getCurrentImage, getCurrentImageLabel, isFeaturedBadge } from './utils/helpers';
import type { Product } from './data/products';

interface ProductCardProps {
  product: Product;
  currentImageIndex: number;
  isAddedToCart: boolean;
  onAddToCart: (productId: number) => void;
  onQuickView: (product: Product) => void;
  onToggleImage: (productId: number) => void;
}

const ProductCard = memo(({
  product,
  currentImageIndex,
  isAddedToCart,
  onAddToCart,
  onQuickView,
  onToggleImage
}: ProductCardProps) => {
  const currentImage = getCurrentImage(product, currentImageIndex);
  const imageLabel = getCurrentImageLabel(product, currentImageIndex);
  const hasAlternateImages = product.alternateImages && product.alternateImages.length > 0;

  return (
    <article
      style={{
        background: COLORS.white,
        border: `1px solid ${COLORS.gray300}`,
        borderRadius: '0',
        boxShadow: '0 2px 0 rgba(0,0,0,0.04)',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateRows: 'auto 1fr auto'
      }}
    >
      {/* Header - Serial, Title, Price */}
      <header style={{
        display: 'grid',
        gridTemplateColumns: '62px 1fr auto',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 14px',
        borderBottom: `1px solid ${COLORS.gray300}`,
        background: COLORS.white
      }}>
        <div style={{
          fontFamily: FONTS.mono,
          fontWeight: '700',
          fontSize: '11px',
          lineHeight: '1',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: COLORS.gray600
        }}>
          {product.serial}
        </div>
        <h2 style={{
          margin: 0,
          fontFamily: FONTS.mono,
          fontWeight: '800',
          fontSize: '12px',
          lineHeight: '1.1',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          color: COLORS.almostBlack
        }}>
          {product.title}
        </h2>
        <div style={{
          fontFamily: FONTS.mono,
          fontWeight: '800',
          fontSize: '20px',
          lineHeight: '1',
          color: COLORS.almostBlack
        }}>
          {product.price}
        </div>
      </header>

      {/* Body - Text, Image, Actions */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 380px) 56px',
          minHeight: '340px'
        }}
        className="pc-body-responsive"
      >
        {/* Text Content */}
        <div style={{
          borderRight: `1px solid ${COLORS.gray300}`,
          padding: '18px 14px',
          display: 'grid',
          alignContent: 'start',
          gap: '14px',
          background: COLORS.white
        }}>
          <h3 style={{
            margin: 0,
            fontFamily: 'var(--font-mono)',
            fontWeight: '700',
            fontSize: '22px',
            lineHeight: '1.15',
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            color: COLORS.almostBlack
          }}>
            {product.name}
          </h3>
          <p style={{
            margin: 0,
            color: COLORS.gray600,
            fontSize: '14px',
            lineHeight: '1.5',
            fontFamily: 'var(--font-serif)',
            fontWeight: '400'
          }}>
            {product.subtitle}
          </p>

          {/* Badges and Color */}
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            {product.badges.map((badge, idx) => {
              const isFeatured = isFeaturedBadge(badge);
              return (
                <span
                  key={idx}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: '24px',
                    padding: '0 10px',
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
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: COLORS.gray600,
              fontFamily: FONTS.mono,
              fontWeight: '600',
              fontSize: '12px',
              lineHeight: '1'
            }}>
              <span style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: product.colorHex,
                border: '1px solid #d9e3f2',
                boxShadow: 'inset 0 0 0 2px #fff'
              }} />
              {product.color}
            </span>
          </div>
        </div>

        {/* Product Image */}
        <figure
          onClick={() => onQuickView(product)}
          style={{
            margin: 0,
            borderLeft: `1px solid ${COLORS.gray300}`,
            borderRight: `1px solid ${COLORS.gray300}`,
            background: COLORS.gray200,
            display: 'grid',
            placeItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer'
          }}
        >
          <ImageWithFallback
            src={currentImage}
            alt={product.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              padding: '20px'
            }}
          />
          {/* Image Toggle Button */}
          {hasAlternateImages && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleImage(product.id);
              }}
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                appearance: 'none',
                border: `1px solid ${COLORS.gray300}`,
                background: COLORS.white,
                color: COLORS.almostBlack,
                fontFamily: FONTS.mono,
                fontWeight: '700',
                fontSize: '10px',
                lineHeight: '1',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '8px 10px',
                borderRadius: '0',
                cursor: 'pointer',
                transition: 'all 0.15s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = COLORS.powderBlue;
                e.currentTarget.style.color = COLORS.powderBlue;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = COLORS.gray300;
                e.currentTarget.style.color = COLORS.almostBlack;
              }}
            >
              View: {imageLabel}
              <ChevronRight size={14} strokeWidth={2.5} />
            </button>
          )}
        </figure>

        {/* Action Buttons */}
        <div
          style={{
            borderLeft: `1px solid ${COLORS.gray300}`,
            display: 'grid',
            alignContent: 'start',
            justifyContent: 'center',
            gap: '8px',
            padding: '14px 0',
            background: COLORS.white
          }}
          className="pc-actions-responsive"
        >
          {/* Add to Cart Button */}
          <button
            onClick={() => onAddToCart(product.id)}
            title={isAddedToCart ? "Added to cart!" : "Add to cart"}
            style={{
              appearance: 'none',
              width: '42px',
              height: '42px',
              border: isAddedToCart ? `2px solid ${COLORS.success}` : `2px solid ${COLORS.almostBlack}`,
              background: isAddedToCart ? COLORS.success : COLORS.almostBlack,
              color: COLORS.white,
              borderRadius: '0',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
              transition: 'all 0.15s',
              position: 'relative'
            }}
            onMouseEnter={(e) => {
              if (!isAddedToCart) {
                e.currentTarget.style.background = COLORS.powderBlue;
                e.currentTarget.style.borderColor = COLORS.powderBlue;
              }
            }}
            onMouseLeave={(e) => {
              if (!isAddedToCart) {
                e.currentTarget.style.background = COLORS.almostBlack;
                e.currentTarget.style.borderColor = COLORS.almostBlack;
              }
            }}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} strokeWidth={2} />
          </button>

          {/* Quick View Button */}
          <button
            onClick={() => onQuickView(product)}
            style={{
              appearance: 'none',
              width: '42px',
              height: '42px',
              border: `2px solid ${COLORS.gray300}`,
              background: COLORS.white,
              color: COLORS.almostBlack,
              borderRadius: '0',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
              transition: 'all 0.15s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = COLORS.powderBlue;
              e.currentTarget.style.color = COLORS.powderBlue;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = COLORS.gray300;
              e.currentTarget.style.color = COLORS.almostBlack;
            }}
            aria-label="Quick view"
          >
            <Maximize2 size={18} strokeWidth={2} />
          </button>
        </div>
      </section>

      {/* Footer - SKU and Shipping Note */}
      <footer style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '8px',
        padding: '10px 14px',
        borderTop: `1px solid ${COLORS.gray300}`,
        background: COLORS.gray100,
        fontSize: '11px',
        lineHeight: '1.2',
        color: COLORS.gray600
      }}>
        <div style={{
          fontFamily: FONTS.mono,
          fontWeight: '700',
          fontSize: '11px',
          lineHeight: '1',
          letterSpacing: '0.18em',
          textTransform: 'uppercase'
        }}>
          SN {product.sku}
        </div>
        <div style={{
          fontFamily: FONTS.serif
        }}>
          {product.shippingNote}
        </div>
      </footer>
    </article>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
