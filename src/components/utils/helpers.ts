/**
 * Utility helper functions
 * Centralized business logic and common operations
 */

import type { Product } from '../data/products';

/**
 * Parse price string to number
 * @example parsePrice('$119') => 119.00
 */
export function parsePrice(priceString: string): number {
  return parseFloat(priceString.replace('$', ''));
}

/**
 * Format number as price string
 * @example formatPrice(119) => '$119.00'
 */
export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

/**
 * Get current image for a product based on image index
 * Returns main image or alternate image based on current index
 */
export function getCurrentImage(product: Product, currentIndex: number = 0): string {
  if (currentIndex === 0) return product.imageUrl;
  return product.alternateImages?.[currentIndex - 1]?.url || product.imageUrl;
}

/**
 * Get label for current image
 * Returns 'Product' for main image or the label of the alternate image
 */
export function getCurrentImageLabel(product: Product, currentIndex: number = 0): string {
  if (currentIndex === 0) return 'Product';
  return product.alternateImages?.[currentIndex - 1]?.label || 'Product';
}

/**
 * Calculate next image index for toggling
 * Cycles through: main image -> alternate 1 -> alternate 2 -> ... -> main image
 */
export function getNextImageIndex(currentIndex: number, maxAlternateImages: number): number {
  return (currentIndex + 1) % (maxAlternateImages + 1);
}

/**
 * Check if badge should use featured styling
 * Featured badges: NEW, Bestseller
 */
export function isFeaturedBadge(badge: string): boolean {
  return badge === 'NEW' || badge === 'Bestseller';
}

/**
 * Filter products by category
 * Returns all products if category is 'All'
 */
export function filterProductsByCategory(products: Product[], category: string): Product[] {
  if (category === 'All') return products;
  return products.filter(p => p.category === category);
}

/**
 * Check if category is available/active
 * Currently: All, Cardigans, Pants, Cameos are available
 */
export function isCategoryAvailable(category: string): boolean {
  return category === 'All' || 
         category === 'Cardigans' || 
         category === 'Pants' || 
         category === 'Cameos';
}
