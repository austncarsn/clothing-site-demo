/**
 * QuickViewDialog Component
 * Responsive product quick view popup - horizontal on desktop, vertical on mobile
 */

import React from 'react';
import { Heart, Share2, ZoomIn, ChevronRight, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import type { Product } from './data/products';

interface QuickViewDialogProps {
  product: Product | null;
  currentImage: string;
  imageLabel: string;
  onClose: () => void;
  onAddToCart: (productId: number) => void;
  onToggleImage: (productId: number) => void;
  onZoomImage: () => void;
}

export const QuickViewDialog: React.FC<QuickViewDialogProps> = ({
  product,
  currentImage,
  imageLabel,
  onClose,
  onAddToCart,
  onToggleImage,
  onZoomImage
}) => {
  if (!product) return null;

  const hasAlternateImages = product.alternateImages && product.alternateImages.length > 0;

  return (
    <Dialog open={product !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        className="max-w-[95vw] sm:max-w-[1100px] lg:max-w-[1200px] border-0 p-0 overflow-hidden"
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '8px',
          border: '1px solid #E4E2DE',
          boxShadow: '0 12px 48px rgba(0, 0, 0, 0.2)',
          maxHeight: '90vh'
        }}
      >
        <DialogTitle className="sr-only">Quick View: {product.title}</DialogTitle>
        <DialogDescription className="sr-only">
          Quick view of {product.name}
        </DialogDescription>

        <div className="quick-view-container">
          {/* Close Button - Mobile Friendly */}
          <button
            onClick={onClose}
            className="quick-view-close-btn"
            aria-label="Close quick view"
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              zIndex: 50,
              appearance: 'none',
              border: '1px solid #E4E2DE',
              background: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(12px)',
              color: '#101316',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.15)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#101316';
              e.currentTarget.style.borderColor = '#101316';
              e.currentTarget.style.color = '#FFFFFF';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.98)';
              e.currentTarget.style.borderColor = '#E4E2DE';
              e.currentTarget.style.color = '#101316';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <X size={20} strokeWidth={2.5} />
          </button>

          {/* Header */}
          <header className="quick-view-header" style={{
            display: 'grid',
            gridTemplateColumns: '80px 1fr auto',
            alignItems: 'center',
            gap: '20px',
            padding: '24px 32px',
            borderBottom: '1px solid #E4E2DE',
            background: '#FFFFFF'
          }}>
            <div style={{
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: '500',
              fontSize: '12px',
              lineHeight: '1',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#6B7280'
            }}>
              {product.serial}
            </div>
            <h2 className="quick-view-title" style={{
              margin: 0,
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: '900',
              fontSize: 'clamp(22px, 4vw, 36px)',
              lineHeight: '1.1',
              letterSpacing: '-0.01em',
              color: '#101316',
              textAlign: 'center'
            }}>
              {product.title}
            </h2>
            <div style={{
              fontFamily: 'Satoshi, sans-serif',
              fontWeight: '700',
              fontSize: 'clamp(20px, 3vw, 28px)',
              lineHeight: '1',
              color: '#101316',
              whiteSpace: 'nowrap'
            }}>
              {product.price}
            </div>
          </header>

          {/* Body - Horizontal Layout */}
          <div className="quick-view-body" style={{
            display: 'grid',
            overflow: 'auto'
          }}>
            <div className="quick-view-content" style={{
              display: 'grid',
              gridTemplateColumns: '400px 1fr',
              gap: 0,
              minHeight: '500px'
            }}>
              {/* Left: Image Section */}
              <div 
                onClick={onZoomImage}
                className="quick-view-image"
                style={{
                  background: '#FCFCFB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '40px',
                  borderRight: '1px solid #E4E2DE',
                  cursor: 'zoom-in',
                  position: 'relative'
                }}>
                <ImageWithFallback
                  src={currentImage}
                  alt={product.title}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '500px',
                    width: 'auto',
                    height: 'auto',
                    objectFit: 'contain',
                    transition: 'transform 0.25s ease'
                  }}
                />
                
                {/* Zoom Hint */}
                <div className="zoom-hint" style={{
                  position: 'absolute',
                  bottom: '20px',
                  right: '20px',
                  background: 'rgba(16, 19, 22, 0.85)',
                  backdropFilter: 'blur(8px)',
                  color: '#ffffff',
                  padding: '10px 14px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'Satoshi, sans-serif',
                  fontSize: '11px',
                  fontWeight: '500',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  pointerEvents: 'none',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}>
                  <ZoomIn size={14} />
                  Click to Zoom
                </div>
                
                {/* Image Toggle */}
                {hasAlternateImages && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleImage(product.id);
                    }}
                    className="image-toggle-btn"
                    style={{
                      position: 'absolute',
                      bottom: '20px',
                      left: '20px',
                      appearance: 'none',
                      border: '1px solid #E4E2DE',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(8px)',
                      color: '#101316',
                      fontFamily: 'Satoshi, sans-serif',
                      fontWeight: '500',
                      fontSize: '11px',
                      lineHeight: '1',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      padding: '10px 14px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      pointerEvents: 'auto'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#101316';
                      e.currentTarget.style.borderColor = '#101316';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                      e.currentTarget.style.borderColor = '#E4E2DE';
                      e.currentTarget.style.color = '#101316';
                    }}
                  >
                    View: {imageLabel}
                    <ChevronRight size={12} strokeWidth={2.5} />
                  </button>
                )}
              </div>

              {/* Right: Details Section */}
              <div className="quick-view-details" style={{
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '28px',
                background: '#FFFFFF',
                overflowY: 'auto'
              }}>
                {/* Product Info */}
                <div>
                  <h3 style={{
                    margin: '0 0 14px 0',
                    fontFamily: 'Satoshi, sans-serif',
                    fontWeight: '500',
                    fontSize: '18px',
                    lineHeight: '1.4',
                    letterSpacing: '0.01em',
                    color: '#374151'
                  }}>
                    {product.name}
                  </h3>
                  <p style={{
                    margin: 0,
                    color: '#6B7280',
                    fontSize: '15px',
                    lineHeight: '1.7',
                    fontFamily: 'Satoshi, sans-serif',
                    fontWeight: '400'
                  }}>
                    {product.subtitle}
                  </p>
                </div>

                {/* Badges & Color */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px'
                }}>
                  <div style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap'
                  }}>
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
                  </div>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '6px 12px',
                    border: '1px solid #E4E2DE',
                    borderRadius: '2px',
                    background: '#FFFFFF',
                    alignSelf: 'flex-start'
                  }}>
                    <span style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: product.colorHex,
                      border: '1px solid #E4E2DE'
                    }} />
                    <span style={{
                      fontFamily: 'Satoshi, sans-serif',
                      fontWeight: '500',
                      fontSize: '11px',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: '#374151'
                    }}>
                      {product.color}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{
                  display: 'grid',
                  gap: '12px',
                  marginTop: 'auto'
                }}>
                  <button
                    onClick={() => {
                      onAddToCart(product.id);
                      onClose();
                    }}
                    style={{
                      appearance: 'none',
                      border: 'none',
                      background: '#101316',
                      color: '#ffffff',
                      fontFamily: 'Satoshi, sans-serif',
                      fontWeight: '700',
                      fontSize: '14px',
                      lineHeight: '1',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      padding: '18px 24px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      boxShadow: '0 2px 8px rgba(16, 19, 22, 0.2)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#374151';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 19, 22, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#101316';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(16, 19, 22, 0.2)';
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
                        border: '1px solid #E4E2DE',
                        background: '#FFFFFF',
                        color: '#101316',
                        fontFamily: 'Satoshi, sans-serif',
                        fontWeight: '500',
                        fontSize: '13px',
                        lineHeight: '1',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        padding: '14px 16px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#101316';
                        e.currentTarget.style.background = '#F8F7F4';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#E4E2DE';
                        e.currentTarget.style.background = '#FFFFFF';
                      }}
                    >
                      <Heart size={14} /> Favorite
                    </button>
                    <button
                      style={{
                        appearance: 'none',
                        border: '1px solid #E4E2DE',
                        background: '#FFFFFF',
                        color: '#101316',
                        fontFamily: 'Satoshi, sans-serif',
                        fontWeight: '500',
                        fontSize: '13px',
                        lineHeight: '1',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        padding: '14px 16px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.25s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#101316';
                        e.currentTarget.style.background = '#F8F7F4';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#E4E2DE';
                        e.currentTarget.style.background = '#FFFFFF';
                      }}
                    >
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                </div>

                {/* SKU & Shipping Info */}
                <div style={{
                  padding: '18px',
                  background: 'rgba(228, 226, 222, 0.3)',
                  border: '1px solid #E4E2DE',
                  borderRadius: '4px'
                }}>
                  <div style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontWeight: '500',
                    fontSize: '11px',
                    lineHeight: '1',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#6B7280',
                    marginBottom: '10px'
                  }}>
                    SKU: {product.sku}
                  </div>
                  <div style={{
                    fontFamily: 'Satoshi, sans-serif',
                    fontSize: '13px',
                    lineHeight: '1.5',
                    color: '#6B7280',
                    fontWeight: '400'
                  }}>
                    {product.shippingNote}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Responsive Styles */}
          <style dangerouslySetInnerHTML={{__html: `
            /* Mobile Close Button */
            @media (max-width: 767px) {
              .quick-view-close-btn {
                width: 48px !important;
                height: 48px !important;
                top: 8px !important;
                right: 8px !important;
              }
            }
            
            /* Mobile: Vertical Stack */
            @media (max-width: 767px) {
              .quick-view-header {
                grid-template-columns: 1fr !important;
                gap: 10px !important;
                padding: 60px 20px 16px !important;
              }
              
              .quick-view-title {
                text-align: left !important;
                font-size: 22px !important;
              }
              
              .quick-view-content {
                grid-template-columns: 1fr !important;
              }
              
              .quick-view-image {
                border-right: none !important;
                border-bottom: 1px solid #E4E2DE !important;
                padding: 28px 20px !important;
                min-height: 280px !important;
                cursor: default !important;
              }
              
              .quick-view-image img {
                max-height: 320px !important;
              }
              
              .quick-view-details {
                padding: 24px 20px 32px !important;
                max-height: calc(90vh - 380px) !important;
                gap: 20px !important;
              }
              
              .zoom-hint {
                display: none !important;
              }
              
              .image-toggle-btn {
                bottom: 14px !important;
                left: 14px !important;
                padding: 10px 14px !important;
                font-size: 10px !important;
                min-height: 44px !important;
              }
            }
            
            /* Tablet: Smaller Horizontal */
            @media (min-width: 768px) and (max-width: 1024px) {
              .quick-view-content {
                grid-template-columns: 340px 1fr !important;
              }
              
              .quick-view-image {
                padding: 32px !important;
              }
              
              .quick-view-details {
                padding: 32px !important;
              }
            }
            
            /* Desktop: Full Horizontal */
            @media (min-width: 1025px) {
              .quick-view-content {
                grid-template-columns: 400px 1fr !important;
              }
            }
            
            /* Hover effect on image (desktop only) */
            @media (min-width: 768px) {
              .quick-view-image:hover img {
                transform: scale(1.02);
              }
            }
            
            /* Ensure close button is always on top */
            .quick-view-close-btn {
              -webkit-tap-highlight-color: transparent;
            }
          `}} />
        </div>
      </DialogContent>
    </Dialog>
  );
};