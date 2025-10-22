/**
 * Global constants for the application
 * Centralized color palette, typography, and reusable values
 */

// ========================================
// COLOR PALETTE
// ========================================
export const COLORS = {
  // Brand colors
  background: '#F2F0EF',
  navyBlack: '#1a1a1a',
  almostBlack: '#0f0f10',
  powderBlue: '#ADC7EA',
  white: '#ffffff',
  
  // Grays
  gray100: '#fafafa',
  gray200: '#f5f5f5',
  gray300: '#e6e6e6',
  gray400: '#d9d9d9',
  gray500: '#999',
  gray600: '#666',
  gray700: '#333',
  
  // Semantic colors
  success: '#4CAF50',
  error: '#ff4444',
  info: '#888',
  
  // Cart drawer specific
  cartBackground: '#0a0b0c',
  cartDark: '#0a0e12',
} as const;

// ========================================
// TYPOGRAPHY
// ========================================
export const FONTS = {
  mono: 'ui-monospace, Menlo, Consolas, monospace',
  serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
} as const;

// ========================================
// TRANSITIONS
// ========================================
export const TRANSITIONS = {
  fast: 'all 0.15s',
  base: 'all 0.2s',
  slow: 'all 0.3s',
  color: 'color 0.2s',
  background: 'background 0.15s',
} as const;

// ========================================
// BORDERS & SHADOWS
// ========================================
export const BORDERS = {
  thin: `1px solid ${COLORS.gray300}`,
  medium: `2px solid ${COLORS.almostBlack}`,
  accent: `2px solid ${COLORS.powderBlue}`,
} as const;

export const SHADOWS = {
  card: '0 2px 0 rgba(0,0,0,0.04)',
  button: '0 2px 4px rgba(0,0,0,0.1)',
  modal: '0 8px 32px rgba(0, 0, 0, 0.3)',
  large: '0 20px 60px rgba(0,0,0,0.5)',
} as const;

// ========================================
// LAYOUT CONSTANTS
// ========================================
export const LAYOUT = {
  maxWidth: '1400px',
  contentMaxWidth: '1180px',
  headerHeight: '80px',
  cardGap: '16px',
} as const;

// ========================================
// PRODUCT CATEGORIES
// ========================================
export const CATEGORIES = ['All', 'Cardigans', 'Pants', 'Cameos', 'Shirts'] as const;
export type Category = typeof CATEGORIES[number];

// ========================================
// BADGE TYPES
// ========================================
export const FEATURED_BADGES = ['NEW', 'Bestseller'] as const;
