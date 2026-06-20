/**
 * Format a number as a price with comma-separated thousands.
 * Produces Western Arabic digits (1,234,567) — not Persian numerals.
 *
 * @param {number|string} value
 * @returns {string}  e.g. "1,234,500"
 */
export function formatPrice(value) {
  const n = Number(value) || 0;
  return n.toLocaleString();
}

/**
 * Calculate the discounted price.
 *
 * @param {number|string} basePrice
 * @param {number|string} discountPercent  0–100
 * @returns {number}
 */
export function discountedPrice(basePrice, discountPercent) {
  const price = Number(basePrice) || 0;
  const discount = Number(discountPercent) || 0;
  if (discount <= 0) return price;
  return Math.round(price - (price * discount) / 100);
}
