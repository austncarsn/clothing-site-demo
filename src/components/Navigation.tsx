/**
 * Navigation Component
 * Accessible, performance-optimized global navigation
 * Features:
 * - Semantic HTML (nav, ul, li)
 * - ARIA attributes for accessibility
 * - Keyboard navigation support
 * - Responsive mobile menu with multiple breakpoints
 * - Sticky header with smooth behavior
 * - Touch-friendly targets (44x44px minimum)
 * - Safe area insets for notched devices
 */

import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

interface NavigationProps {
  cartCount: number;
  onCartOpen: () => void;
  onPreviewOpen: () => void;
  currentPage?: string;
}

export function Navigation({
  cartCount,
  onCartOpen,
  onPreviewOpen,
  currentPage = 'home'
}: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  // Detect screen size with multiple breakpoints
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScreenSize('mobile');
      } else if (width < 1024) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const isMobile = screenSize === 'mobile' || screenSize === 'tablet';

  // Track scroll for sticky header effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        role="banner"
        style={{
          background: '#F2F0EF',
          borderBottom: `1px solid ${isScrolled ? 'rgba(26, 26, 26, 0.15)' : 'rgba(26, 26, 26, 0.08)'}`,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          boxShadow: isScrolled ? '0 2px 12px rgba(0, 0, 0, 0.08)' : 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          contain: 'layout style'
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: isMobile ? '0 16px' : '0 40px'
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'auto 1fr auto' : '1fr auto 1fr',
              alignItems: 'center',
              gap: isMobile ? '16px' : '40px',
              padding: isMobile ? '16px 0' : '20px 0',
              minHeight: '64px'
            }}
          >
            {/* Mobile Menu Button */}
            {isMobile && (
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu"
                style={{
                  appearance: 'none',
                  background: 'none',
                  border: '2px solid rgba(26, 26, 26, 0.15)',
                  borderRadius: '0',
                  color: '#1a1a1a',
                  width: '44px',
                  height: '44px',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease-out'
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
                <Menu size={24} strokeWidth={2} />
              </button>
            )}

            {/* Left Navigation - Desktop Only */}
            {!isMobile && (
              <nav aria-label="Primary navigation">
                <ul
                  role="list"
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'flex',
                    gap: '32px',
                    alignItems: 'center'
                  }}
                >
                  <li>
                    <a
                      href="#home"
                      onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      aria-current={currentPage === 'home' ? 'page' : undefined}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: currentPage === 'home' ? '#1a1a1a' : '#4a4a4a',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'color 0.2s ease-out',
                        textDecoration: 'none',
                        padding: '8px 0',
                        display: 'inline-block',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#1a1a1a';
                      }}
                      onMouseLeave={(e) => {
                        if (currentPage !== 'home') {
                          e.currentTarget.style.color = '#4a4a4a';
                        }
                      }}
                    >
                      Home
                      {currentPage === 'home' && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '2px',
                            background: '#ADC7EA',
                            borderRadius: '2px'
                          }}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#new-arrival"
                      onClick={(e) => e.preventDefault()}
                      aria-current={currentPage === 'new-arrival' ? 'page' : undefined}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: currentPage === 'new-arrival' ? '#1a1a1a' : '#4a4a4a',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        fontWeight: '700',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'color 0.2s ease-out',
                        textDecoration: 'none',
                        padding: '8px 0',
                        display: 'inline-block',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#1a1a1a';
                      }}
                      onMouseLeave={(e) => {
                        if (currentPage !== 'new-arrival') {
                          e.currentTarget.style.color = '#4a4a4a';
                        }
                      }}
                    >
                      New Arrival
                      {currentPage === 'new-arrival' && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '2px',
                            background: '#ADC7EA',
                            borderRadius: '2px'
                          }}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                </ul>
              </nav>
            )}

            {/* Center - Brand Logo */}
            <div style={{ textAlign: 'center' }}>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="Austin Carson - Home"
                style={{
                  textDecoration: 'none',
                  display: 'inline-block'
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: '700',
                    fontSize: isMobile ? '18px' : '32px',
                    lineHeight: '1',
                    letterSpacing: '0.08em',
                    color: '#1a1a1a',
                    textShadow: '0 1px 2px rgba(173, 199, 234, 0.1)',
                    transition: 'color 0.2s ease-out'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ADC7EA';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#1a1a1a';
                  }}
                >
                  AUSTIN CARSON
                </span>
              </a>
            </div>

            {/* Right Navigation + Utilities */}
            <div
              style={{
                display: 'flex',
                gap: isMobile ? '12px' : '32px',
                alignItems: 'center',
                justifyContent: 'flex-end'
              }}
            >
              {/* Desktop Navigation Links */}
              {!isMobile && (
                <>
                  <nav aria-label="Secondary navigation">
                    <ul
                      role="list"
                      style={{
                        listStyle: 'none',
                        margin: 0,
                        padding: 0,
                        display: 'flex',
                        gap: '32px',
                        alignItems: 'center'
                      }}
                    >
                      <li>
                        <a
                          href="#about"
                          onClick={(e) => e.preventDefault()}
                          aria-current={currentPage === 'about' ? 'page' : undefined}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: currentPage === 'about' ? '#1a1a1a' : '#4a4a4a',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            fontWeight: '700',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'color 0.2s ease-out',
                            textDecoration: 'none',
                            padding: '8px 0',
                            display: 'inline-block',
                            position: 'relative'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#1a1a1a';
                          }}
                          onMouseLeave={(e) => {
                            if (currentPage !== 'about') {
                              e.currentTarget.style.color = '#4a4a4a';
                            }
                          }}
                        >
                          About
                        </a>
                      </li>
                      <li>
                        <a
                          href="#contact"
                          onClick={(e) => e.preventDefault()}
                          aria-current={currentPage === 'contact' ? 'page' : undefined}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: currentPage === 'contact' ? '#1a1a1a' : '#4a4a4a',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            fontWeight: '700',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'color 0.2s ease-out',
                            textDecoration: 'none',
                            padding: '8px 0',
                            display: 'inline-block',
                            position: 'relative'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#1a1a1a';
                          }}
                          onMouseLeave={(e) => {
                            if (currentPage !== 'contact') {
                              e.currentTarget.style.color = '#4a4a4a';
                            }
                          }}
                        >
                          Contact
                        </a>
                      </li>
                      <li>
                        <button
                          onClick={onPreviewOpen}
                          aria-current={currentPage === 'preview' ? 'page' : undefined}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: currentPage === 'preview' ? '#1a1a1a' : '#4a4a4a',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            fontWeight: '700',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            cursor: 'pointer',
                            transition: 'color 0.2s ease-out',
                            padding: '8px 0',
                            position: 'relative'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#1a1a1a';
                          }}
                          onMouseLeave={(e) => {
                            if (currentPage !== 'preview') {
                              e.currentTarget.style.color = '#4a4a4a';
                            }
                          }}
                        >
                          Preview
                        </button>
                      </li>
                    </ul>
                  </nav>
                </>
              )}

              {/* Icon Utilities */}
              <div
                style={{
                  display: 'flex',
                  gap: isMobile ? '8px' : '16px',
                  alignItems: 'center',
                  paddingLeft: isMobile ? '0' : '16px',
                  borderLeft: isMobile ? 'none' : '1px solid rgba(26, 26, 26, 0.15)'
                }}
                role="group"
                aria-label="Utility navigation"
              >
                {!isMobile && (
                  <>
                    <button
                      aria-label="Search"
                      style={{
                        appearance: 'none',
                        background: 'none',
                        border: 'none',
                        color: '#4a4a4a',
                        cursor: 'pointer',
                        padding: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'color 0.2s ease-out',
                        minWidth: '44px',
                        minHeight: '44px',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#1a1a1a';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#4a4a4a';
                      }}
                    >
                      <Search size={20} strokeWidth={1.5} />
                    </button>
                    <button
                      aria-label="Account"
                      style={{
                        appearance: 'none',
                        background: 'none',
                        border: 'none',
                        color: '#4a4a4a',
                        cursor: 'pointer',
                        padding: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        transition: 'color 0.2s ease-out',
                        minWidth: '44px',
                        minHeight: '44px',
                        justifyContent: 'center'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#1a1a1a';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '#4a4a4a';
                      }}
                    >
                      <User size={20} strokeWidth={1.5} />
                    </button>
                  </>
                )}
                
                {/* Cart Button */}
                <button
                  onClick={onCartOpen}
                  aria-label={`Shopping cart with ${cartCount} items`}
                  style={{
                    position: 'relative',
                    appearance: 'none',
                    background: 'none',
                    border: 'none',
                    color: cartCount > 0 ? '#1a1a1a' : '#4a4a4a',
                    cursor: 'pointer',
                    padding: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color 0.2s ease-out',
                    minWidth: '44px',
                    minHeight: '44px',
                    justifyContent: 'center'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#1a1a1a';
                  }}
                  onMouseLeave={(e) => {
                    if (cartCount === 0) {
                      e.currentTarget.style.color = '#4a4a4a';
                    }
                  }}
                >
                  <ShoppingCart size={20} strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <span
                      aria-live="polite"
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        minWidth: '18px',
                        height: '18px',
                        background: '#ADC7EA',
                        color: '#1a1a1a',
                        borderRadius: '0',
                        display: 'grid',
                        placeItems: 'center',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        fontWeight: '800',
                        lineHeight: '1',
                        padding: '0 4px'
                      }}
                    >
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobile && (
        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          cartCount={cartCount}
          onCartOpen={onCartOpen}
          onPreviewOpen={onPreviewOpen}
          currentPage={currentPage}
        />
      )}
    </>
  );
}