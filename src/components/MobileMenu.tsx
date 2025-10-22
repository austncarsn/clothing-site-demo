/**
 * MobileMenu Component
 * Accessible mobile navigation with focus trap and scroll lock
 * Features:
 * - Full-screen overlay on mobile
 * - Keyboard navigation (Tab, Shift+Tab, Esc)
 * - Focus trap when open
 * - Scroll lock
 * - Touch-friendly 44x44px targets
 * - ARIA attributes for accessibility
 */

import React, { useEffect } from 'react';
import { X, Search, User, ShoppingCart } from 'lucide-react';
import { useFocusTrap } from './hooks/useFocusTrap';
import { useScrollLock } from './hooks/useScrollLock';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  cartCount: number;
  onCartOpen: () => void;
  currentPage?: string;
  onPreviewOpen?: () => void;
}

export function MobileMenu({
  isOpen,
  onClose,
  cartCount,
  onCartOpen,
  currentPage = 'home',
  onPreviewOpen
}: MobileMenuProps) {
  const containerRef = useFocusTrap({
    isActive: isOpen,
    onClose,
    allowEscape: true
  });

  // Lock scroll when menu is open
  useScrollLock(isOpen);

  // Prevent body scroll on mount
  useEffect(() => {
    if (isOpen) {
      // Prevent background scroll on iOS
      const preventScroll = (e: TouchEvent) => {
        e.preventDefault();
      };
      
      document.body.addEventListener('touchmove', preventScroll, { passive: false });
      
      return () => {
        document.body.removeEventListener('touchmove', preventScroll);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(26, 26, 26, 0.6)',
          backdropFilter: 'blur(8px)',
          zIndex: 999,
          animation: 'fadeIn 0.3s ease-out'
        }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Menu */}
      <nav
        ref={containerRef as React.RefObject<HTMLElement>}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1000,
          background: '#F2F0EF',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideInRight 0.3s ease-out',
          overflow: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {/* Header with Close Button */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 24px',
            borderBottom: '1px solid rgba(26, 26, 26, 0.1)'
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '18px',
              fontWeight: '700',
              letterSpacing: '0.08em',
              color: '#1a1a1a'
            }}
          >
            MENU
          </span>
          
          <button
            onClick={onClose}
            aria-label="Close menu"
            style={{
              appearance: 'none',
              background: 'none',
              border: '2px solid rgba(26, 26, 26, 0.15)',
              color: '#1a1a1a',
              width: '44px',
              height: '44px',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease-out',
              borderRadius: '0'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#ADC7EA';
              e.currentTarget.style.background = 'rgba(173, 199, 234, 0.1)';
              e.currentTarget.style.color = '#1a1a1a';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(26, 26, 26, 0.15)';
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = '#1a1a1a';
            }}
          >
            <X size={24} strokeWidth={2} />
          </button>
        </div>

        {/* Primary Navigation Links */}
        <div style={{ flex: 1, padding: '40px 24px' }}>
          <ul
            role="list"
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}
          >
            {[
              { label: 'Home', id: 'home', action: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); onClose(); } },
              { label: 'New Arrival', id: 'new-arrival', action: onClose },
              { label: 'About', id: 'about', action: onClose },
              { label: 'Contact', id: 'contact', action: onClose },
              { label: 'Preview', id: 'preview', action: () => { if (onPreviewOpen) onPreviewOpen(); onClose(); } }
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={link.action}
                  aria-current={currentPage === link.id ? 'page' : undefined}
                  style={{
                    width: '100%',
                    minHeight: '44px',
                    padding: '12px 20px',
                    background: currentPage === link.id ? 'rgba(173, 199, 234, 0.2)' : 'transparent',
                    border: currentPage === link.id ? '1px solid #ADC7EA' : '1px solid transparent',
                    borderRadius: '0',
                    color: currentPage === link.id ? '#1a1a1a' : '#4a4a4a',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '16px',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease-out',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== link.id) {
                      e.currentTarget.style.background = 'rgba(173, 199, 234, 0.15)';
                      e.currentTarget.style.borderColor = 'rgba(173, 199, 234, 0.4)';
                      e.currentTarget.style.color = '#1a1a1a';
                      e.currentTarget.style.paddingLeft = '24px';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== link.id) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderColor = 'transparent';
                      e.currentTarget.style.color = '#4a4a4a';
                      e.currentTarget.style.paddingLeft = '20px';
                    }
                  }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Utility Actions */}
        <div
          style={{
            padding: '24px',
            borderTop: '1px solid rgba(26, 26, 26, 0.1)',
            background: 'rgba(0, 0, 0, 0.03)'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px'
            }}
          >
            {/* Search */}
            <button
              aria-label="Search"
              style={{
                appearance: 'none',
                background: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid rgba(26, 26, 26, 0.15)',
                borderRadius: '0',
                color: '#4a4a4a',
                minHeight: '56px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-out',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: '600',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(173, 199, 234, 0.2)';
                e.currentTarget.style.borderColor = '#ADC7EA';
                e.currentTarget.style.color = '#1a1a1a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
                e.currentTarget.style.borderColor = 'rgba(26, 26, 26, 0.15)';
                e.currentTarget.style.color = '#4a4a4a';
              }}
            >
              <Search size={20} strokeWidth={1.5} />
              <span>Search</span>
            </button>

            {/* Account */}
            <button
              aria-label="Account"
              style={{
                appearance: 'none',
                background: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid rgba(26, 26, 26, 0.15)',
                borderRadius: '0',
                color: '#4a4a4a',
                minHeight: '56px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-out',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: '600',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(173, 199, 234, 0.2)';
                e.currentTarget.style.borderColor = '#ADC7EA';
                e.currentTarget.style.color = '#1a1a1a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
                e.currentTarget.style.borderColor = 'rgba(26, 26, 26, 0.15)';
                e.currentTarget.style.color = '#4a4a4a';
              }}
            >
              <User size={20} strokeWidth={1.5} />
              <span>Account</span>
            </button>

            {/* Cart */}
            <button
              onClick={() => {
                onCartOpen();
                onClose();
              }}
              aria-label={`Cart with ${cartCount} items`}
              style={{
                appearance: 'none',
                position: 'relative',
                background: cartCount > 0 ? 'rgba(173, 199, 234, 0.25)' : 'rgba(255, 255, 255, 0.5)',
                border: `1px solid ${cartCount > 0 ? '#ADC7EA' : 'rgba(26, 26, 26, 0.15)'}`,
                borderRadius: '0',
                color: cartCount > 0 ? '#1a1a1a' : '#4a4a4a',
                minHeight: '56px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease-out',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: '600',
                letterSpacing: '0.08em',
                textTransform: 'uppercase'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(173, 199, 234, 0.3)';
                e.currentTarget.style.borderColor = '#ADC7EA';
                e.currentTarget.style.color = '#1a1a1a';
              }}
              onMouseLeave={(e) => {
                if (cartCount > 0) {
                  e.currentTarget.style.background = 'rgba(173, 199, 234, 0.25)';
                  e.currentTarget.style.borderColor = '#ADC7EA';
                  e.currentTarget.style.color = '#1a1a1a';
                } else {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.5)';
                  e.currentTarget.style.borderColor = 'rgba(26, 26, 26, 0.15)';
                  e.currentTarget.style.color = '#4a4a4a';
                }
              }}
            >
              <ShoppingCart size={20} strokeWidth={1.5} />
              <span>Cart{cartCount > 0 ? ` (${cartCount})` : ''}</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}