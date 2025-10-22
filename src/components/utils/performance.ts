/**
 * Performance utility functions
 * Debouncing, throttling, and smooth scroll helpers
 */

/**
 * Debounce function calls to improve performance
 * Waits for a pause in calls before executing
 * 
 * @param func - Function to debounce
 * @param wait - Milliseconds to wait
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function calls to limit execution frequency
 * Ensures function runs at most once per time period
 * 
 * @param func - Function to throttle
 * @param limit - Milliseconds between executions
 * @returns Throttled function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Smooth scroll to element with optional offset
 * Uses native smooth scrolling with fallback
 * 
 * @param element - Element to scroll to
 * @param offset - Optional offset from top (default: 0)
 */
export function smoothScrollTo(element: HTMLElement | null, offset: number = 0): void {
  if (!element) return;
  
  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
  
  window.scrollTo({
    top: targetPosition,
    behavior: 'smooth'
  });
}

/**
 * Smooth scroll to top of page
 */
export function smoothScrollToTop(): void {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

/**
 * Request animation frame with fallback
 * Ensures animations run at optimal frame rate
 * 
 * @param callback - Function to execute on next frame
 * @returns Request ID for cancellation
 */
export const requestFrame = (callback: () => void): number => {
  return requestAnimationFrame(callback);
};

/**
 * Cancel animation frame
 * @param id - Request ID to cancel
 */
export const cancelFrame = (id: number): void => {
  cancelAnimationFrame(id);
};

/**
 * Batch DOM reads and writes for better performance
 * Prevents layout thrashing by grouping operations
 * 
 * @param reads - Array of read operations
 * @param writes - Array of write operations
 */
export function batchDOMOperations(
  reads: Array<() => void>,
  writes: Array<() => void>
): void {
  requestAnimationFrame(() => {
    // Batch all reads first
    reads.forEach(read => read());
    
    // Then batch all writes
    requestAnimationFrame(() => {
      writes.forEach(write => write());
    });
  });
}

/**
 * Preload image for smoother loading
 * @param src - Image source URL
 * @returns Promise that resolves when image is loaded
 */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Check if user prefers reduced motion
 * Respects accessibility preferences
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Get optimal transition duration based on user preferences
 * Returns 0 if user prefers reduced motion
 * 
 * @param defaultDuration - Default duration in ms
 * @returns Duration in ms
 */
export function getTransitionDuration(defaultDuration: number): number {
  return prefersReducedMotion() ? 0 : defaultDuration;
}
