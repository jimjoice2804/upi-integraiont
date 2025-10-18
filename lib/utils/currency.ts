// Currency formatting utilities

/**
 * Format amount to Indian currency format (₹)
 */
export const formatCurrency = (
    amount: number,
    currency: string = 'INR',
    locale: string = 'en-IN'
): string => {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(amount);
};

/**
 * Format amount with custom symbol
 */
export const formatPrice = (amount: number, symbol: string = '₹'): string => {
    return `${symbol}${amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
};

/**
 * Calculate discount percentage
 */
export const calculateDiscount = (originalPrice: number, currentPrice: number): number => {
    if (originalPrice <= currentPrice) return 0;
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

/**
 * Format discount percentage
 */
export const formatDiscount = (originalPrice: number, currentPrice: number): string => {
    const discount = calculateDiscount(originalPrice, currentPrice);
    return discount > 0 ? `${discount}% OFF` : '';
};

/**
 * Parse currency string to number
 */
export const parseCurrency = (value: string): number => {
    // Remove currency symbols and commas
    const cleaned = value.replace(/[₹$,\s]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
};

/**
 * Round to 2 decimal places
 */
export const roundAmount = (amount: number): number => {
    return Math.round(amount * 100) / 100;
};

/**
 * Convert paise to rupees
 */
export const paiseToRupees = (paise: number): number => {
    return paise / 100;
};

/**
 * Convert rupees to paise
 */
export const rupeesToPaise = (rupees: number): number => {
    return Math.round(rupees * 100);
};
