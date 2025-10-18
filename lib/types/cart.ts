// Cart related type definitions

import { Product } from './product';

export interface CartItem {
    product: Product;
    quantity: number;
    addedAt: Date;
}

export interface Cart {
    items: CartItem[];
    totalItems: number;
    subtotal: number;
    tax: number;
    taxRate: number; // e.g., 0.18 for 18% GST
    shipping: number;
    discount: number;
    total: number;
    currency: string;
}

export interface CartAction {
    type: 'ADD_ITEM' | 'REMOVE_ITEM' | 'UPDATE_QUANTITY' | 'CLEAR_CART' | 'APPLY_DISCOUNT';
    payload?: any;
}

export interface CartSummary {
    itemCount: number;
    subtotal: number;
    total: number;
}
