/**
 * ProductCardPremium Component
 * Premium e-commerce layout with two-column structure
 * Left: Product info | Right: Hero image
 */

import React, { memo, useState } from 'react';
import { ShoppingCart, Maximize2, ChevronRight, Check } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getCurrentImage, getCurrentImageLabel } from './utils/helpers';
import type { Product } from './data/products';

interface ProductCardPremiumProps {
  product: Product;
  currentImageIndex: number;
  isAddedToCart: boolean;
  onAddToCart: (productId: number) => void;
  onQuickView: (product: Product) => void;
  onToggleImage: (productId: number) => void;
  isSoldOut?: boolean;
}

const ProductCardPremium = memo((props: ProductCardPremiumProps) => {
  const {
    product,
    currentImageIndex,
    isAddedToCart,
    onAddToCart,
    onQuickView,
    onToggleImage,
    isSoldOut = false
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const currentImage = getCurrentImage(product, currentImageIndex);
  const imageLabel = getCurrentImageLabel(product, currentImageIndex);
  const hasAlternateImages = product.alternateImages && product.alternateImages.length > 0;

  return (
    <article
      className="premium-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: '#F8F7F4',
        border: '1px solid #E4E2DE',
        borderRadius: '4px',
        overflow: 'hidden',
        transition: 'all 0.25s ease',
        boxShadow: isHovered && !isSoldOut 
          ? '0 8px 24px rgba(0,0,0,0.12)' 
          : '0 2px 8px rgba(0,0,0,0.06)',
        opacity: isSoldOut ? 0.65 : 1,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
      }}
    >
      {/* Sold Out Overlay */}
      {isSoldOut && (
        <div
          style={{
            position: 'absolute',
            top: '24px',
            left: '24px',
            zIndex: 10,
            background: '#101316',
            color: '#FFFFFF',
            padding: '8px 16px',
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: '700',
            fontSize: '12px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          Sold Out
        </div>
      )}

      {/* Main Content Container */}
      <div
        className="premium-card-content"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          flex: 1,
          minHeight: '520px'
        }}
      >
        {/* Left Column: Product Info */}
        <div
          style={{
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            order: 2
          }}
          className="premium-card-left"
        >
          {/* Header: Meta Info */}
          <header
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            {/* Serial and Category */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              <span
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: '500',
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#6B7280'
                }}
              >
                {product.serial}
              </span>
              <span
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: '500',
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#6B7280'
                }}
              >
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h2
              style={{
                margin: 0,
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: '900',
                fontSize: '32px',
                lineHeight: '1.1',
                letterSpacing: '-0.01em',
                color: '#101316'
              }}
            >
              {product.title}
            </h2>

            {/* Name/Variant */}
            <h3
              style={{
                margin: 0,
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: '500',
                fontSize: '16px',
                lineHeight: '1.5',
                color: '#374151',
                letterSpacing: '0.01em'
              }}
            >
              {product.name}
            </h3>
          </header>

          {/* Body: Description */}
          <p
            style={{
              margin: 0,
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: '400',
              fontSize: '15px',
              lineHeight: '1.6',
              color: '#6B7280',
              flex: 1
            }}
          >
            {product.subtitle}
          </p>

          {/* Badges and Color Info */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            {product.badges.map((badge, idx) => (
              <span
                key={idx}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '6px 12px',
                  border: '1px solid #E4E2DE',
                  borderRadius: '2px',
                  background: '#FFFFFF',
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: '500',
                  fontSize: '11px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#374151'
                }}
              >
                {badge}
              </span>
            ))}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                border: '1px solid #E4E2DE',
                borderRadius: '2px',
                background: '#FFFFFF'
              }}
            >
              <span
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: product.colorHex,
                  border: '1px solid #E4E2DE'
                }}
              />
              <span
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: '500',
                  fontSize: '11px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#374151'
                }}
              >
                {product.color}
              </span>
            </div>
          </div>

          {/* Footer: Actions */}
          <footer
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '24px',
              borderTop: '1px solid #E4E2DE'
            }}
          >
            {/* Price */}
            <div
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: '700',
                fontSize: '20px',
                color: '#101316'
              }}
            >
              {product.price}
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                gap: '8px'
              }}
            >
              {/* Add to Cart */}
              <button
                onClick={() => !isSoldOut && onAddToCart(product.id)}
                disabled={isSoldOut}
                aria-label={isSoldOut ? "Sold out" : (isAddedToCart ? "Added to cart" : "Add to cart")}
                style={{
                  appearance: 'none',
                  width: '48px',
                  height: '48px',
                  border: 'none',
                  borderRadius: '4px',
                  background: isSoldOut 
                    ? '#D1D5DB' 
                    : isAddedToCart 
                      ? '#10B981' 
                      : '#101316',
                  color: '#FFFFFF',
                  cursor: isSoldOut ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.25s ease',
                  transform: isHovered && !isSoldOut && !isAddedToCart ? 'translateY(-2px)' : 'translateY(0)',
                  boxShadow: isHovered && !isSoldOut && !isAddedToCart
                    ? '0 4px 12px rgba(16, 19, 22, 0.3)'
                    : '0 2px 4px rgba(0,0,0,0.1)',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.outline = '2px solid #101316';
                  e.currentTarget.style.outlineOffset = '2px';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.outline = 'none';
                }}
              >
                {isAddedToCart ? (
                  <Check size={20} strokeWidth={2.5} />
                ) : (
                  <ShoppingCart size={20} strokeWidth={2} />
                )}
              </button>

              {/* Quick View */}
              <button
                onClick={() => onQuickView(product)}
                aria-label="Quick view product details"
                style={{
                  appearance: 'none',
                  width: '48px',
                  height: '48px',
                  border: '1px solid #E4E2DE',
                  borderRadius: '4px',
                  background: '#FFFFFF',
                  color: '#101316',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.25s ease',
                  transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                  boxShadow: isHovered 
                    ? '0 4px 12px rgba(0,0,0,0.1)' 
                    : '0 2px 4px rgba(0,0,0,0.05)',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.outline = '2px solid #101316';
                  e.currentTarget.style.outlineOffset = '2px';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.outline = 'none';
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#101316';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E4E2DE';
                }}
              >
                <Maximize2 size={20} strokeWidth={2} />
              </button>
            </div>
          </footer>
        </div>

        {/* Right Column: Hero Image */}
        <div
          onClick={() => onQuickView(product)}
          style={{
            position: 'relative',
            background: '#FCFCFB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            cursor: 'pointer',
            overflow: 'hidden',
            order: 1,
            minHeight: '400px',
            transition: 'all 0.25s ease',
            boxShadow: isHovered && !isSoldOut
              ? 'inset 0 0 40px rgba(173, 199, 234, 0.15), 0 2px 6px rgba(0,0,0,0.08)'
              : 'inset 0 0 0 rgba(173, 199, 234, 0), 0 2px 6px rgba(0,0,0,0.08)'
          }}
          className="premium-card-right"
        >
          <ImageWithFallback
            src={currentImage}
            alt={product.title}
            style={{
              width: '100%',
              height: '100%',
              maxHeight: '500px',
              objectFit: 'contain',
              transition: 'transform 0.25s ease',
              transform: isHovered && !isSoldOut ? 'scale(1.03)' : 'scale(1)'
            }}
          />

          {/* Image Toggle Button */}
          {hasAlternateImages && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleImage(product.id);
              }}
              aria-label={`Switch to ${imageLabel} view`}
              style={{
                position: 'absolute',
                bottom: '16px',
                right: '16px',
                appearance: 'none',
                border: '1px solid #E4E2DE',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(8px)',
                color: '#101316',
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: '500',
                fontSize: '12px',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                padding: '10px 14px',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                outline: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#101316';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.borderColor = '#101316';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                e.currentTarget.style.color = '#101316';
                e.currentTarget.style.borderColor = '#E4E2DE';
              }}
              onFocus={(e) => {
                e.currentTarget.style.outline = '2px solid #101316';
                e.currentTarget.style.outlineOffset = '2px';
              }}
              onBlur={(e) => {
                e.currentTarget.style.outline = 'none';
              }}
            >
              View: {imageLabel}
              <ChevronRight size={14} strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>

      {/* SKU Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 32px',
          background: 'rgba(228, 226, 222, 0.3)',
          borderTop: '1px solid #E4E2DE'
        }}
      >
        <span
          style={{
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: '500',
            fontSize: '11px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#6B7280'
          }}
        >
          SKU: {product.sku}
        </span>
        <span
          style={{
            fontFamily: 'Satoshi, sans-serif',
            fontWeight: '400',
            fontSize: '12px',
            color: '#6B7280'
          }}
        >
          {product.shippingNote}
        </span>
      </div>

      {/* Responsive Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 768px) {
          .premium-card-content {
            grid-template-columns: 1fr 1.2fr !important;
          }
          
          .premium-card-left {
            order: 1 !important;
          }
          
          .premium-card-right {
            order: 2 !important;
            border-left: 1px solid #E4E2DE;
          }
        }

        @media (max-width: 767px) {
          .premium-card-content {
            grid-template-columns: 1fr !important;
          }
          
          .premium-card-left {
            padding: 24px !important;
          }
          
          .premium-card-right {
            min-height: 320px !important;
            padding: 24px !important;
          }
        }

        /* Focus visible for better keyboard navigation */
        .premium-card:focus-within {
          outline: 2px solid #101316;
          outline-offset: 2px;
        }
      `}} />
    </article>
  );
});

ProductCardPremium.displayName = 'ProductCardPremium';

export default ProductCardPremium;