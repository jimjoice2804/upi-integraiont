// Cart utility functions

import { Cart, CartItem } from '../types/cart';
import { Product } from '../types/product';

const TAX_RATE = 0.18; // 18% GST
const SHIPPING_THRESHOLD = 500; // Free shipping above ₹500
const SHIPPING_COST = 50; // ₹50 shipping fee

/**
 * Calculate cart totals including tax and shipping
 */
export const calculateCartTotals = (items: CartItem[]): Cart => {
    const subtotal = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    const tax = subtotal * TAX_RATE;
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + tax + shipping;
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
        items,
        totalItems,
        subtotal: parseFloat(subtotal.toFixed(2)),
        tax: parseFloat(tax.toFixed(2)),
        taxRate: TAX_RATE,
        shipping: parseFloat(shipping.toFixed(2)),
        discount: 0,
        total: parseFloat(total.toFixed(2)),
        currency: 'INR',
    };
};

/**
 * Add item to cart or update quantity if already exists
 */
export const addToCart = (items: CartItem[], product: Product, quantity: number = 1): CartItem[] => {
    // console.log(items, product, quantity)
    const existingItemIndex = items.findIndex(item => item.product.id === product.id);

    if (existingItemIndex > -1) {
        // Item exists, update quantity
        const updatedItems = [...items];
        const newQuantity = updatedItems[existingItemIndex].quantity + quantity;

        // Check stock availability
        if (newQuantity > product.stock) {
            throw new Error(`Only ${product.stock} items available in stock`);
        }

        updatedItems[existingItemIndex].quantity = newQuantity;
        return updatedItems;
    } else {
        // New item, add to cart
        if (quantity > product.stock) {
            throw new Error(`Only ${product.stock} items available in stock`);
        }

        return [
            ...items,
            {
                product,
                quantity,
                addedAt: new Date(),
            },
        ];
    }
};

/**
 * Remove item from cart
 */
export const removeFromCart = (items: CartItem[], productId: string): CartItem[] => {
    return items.filter(item => item.product.id !== productId);
};

/**
 * Update item quantity in cart
 */
export const updateCartItemQuantity = (
    items: CartItem[],
    productId: string,
    quantity: number
): CartItem[] => {
    if (quantity <= 0) {
        return removeFromCart(items, productId);
    }

    return items.map(item => {
        if (item.product.id === productId) {
            // Check stock availability
            if (quantity > item.product.stock) {
                throw new Error(`Only ${item.product.stock} items available in stock`);
            }
            return { ...item, quantity };
        }
        return item;
    });
};

/**
 * Clear all items from cart
 */
export const clearCart = (): CartItem[] => {
    return [];
};

/**
 * Get cart from localStorage
 */
export const getCartFromStorage = (): CartItem[] => {
    if (typeof window === 'undefined') return [];

    try {
        const cartData = localStorage.getItem('cart');
        if (!cartData) return [];

        const items = JSON.parse(cartData);
        // Convert date strings back to Date objects
        return items.map((item: any) => ({
            ...item,
            addedAt: new Date(item.addedAt),
        }));
    } catch (error) {
        console.error('Error loading cart from storage:', error);
        return [];
    }
};

/**
 * Save cart to localStorage
 */
export const saveCartToStorage = (items: CartItem[]): void => {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem('cart', JSON.stringify(items));
    } catch (error) {
        console.error('Error saving cart to storage:', error);
    }
};

/**
 * Check if product is in cart
 */
export const isProductInCart = (items: CartItem[], productId: string): boolean => {
    return items.some(item => item.product.id === productId);
};

/**
 * Get cart item count
 */
export const getCartItemCount = (items: CartItem[]): number => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
};
