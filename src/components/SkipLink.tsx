/**
 * SkipLink Component
 * Accessibility feature for keyboard users
 * Allows skipping navigation and jumping to main content
 */

import React from 'react';

export function SkipLink() {
  return (
    <a
      href="#main-content"
      style={{
        position: 'absolute',
        left: '-9999px',
        zIndex: 9999,
        padding: '12px 20px',
        background: '#1a1a1a',
        color: '#ffffff',
        fontFamily: 'var(--font-mono)',
        fontSize: '14px',
        fontWeight: '700',
        letterSpacing: '0.05em',
        textDecoration: 'none',
        borderRadius: '0',
        border: '2px solid #ADC7EA',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
      }}
      onFocus={(e) => {
        e.currentTarget.style.left = '20px';
        e.currentTarget.style.top = '20px';
      }}
      onBlur={(e) => {
        e.currentTarget.style.left = '-9999px';
      }}
    >
      Skip to main content
    </a>
  );
}
