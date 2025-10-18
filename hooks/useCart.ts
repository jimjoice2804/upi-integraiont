'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    createElement,
    useState,
    type ReactNode,
} from 'react';
import { CartItem, Cart } from '@/lib/types/cart';
import { Product } from '@/lib/types/product';
import {
    calculateCartTotals,
    addToCart as addToCartUtil,
    removeFromCart as removeFromCartUtil,
    updateCartItemQuantity as updateQuantityUtil,
    clearCart as clearCartUtil,
    getCartFromStorage,
    saveCartToStorage,
} from '@/lib/utils/cart';

interface CartContextValue {
    items: CartItem[];
    cart: Cart | null;
    isLoading: boolean;
    addToCart: (product: Product, quantity?: number) => { success: boolean; error?: string };
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => { success: boolean; error?: string };
    clearCart: () => void;
    getItemQuantity: (productId: string) => number;
    isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [cart, setCart] = useState<Cart | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const savedItems = getCartFromStorage();
        setItems(savedItems);
        setIsLoading(false);
    }, []);

    useEffect(() => {
        const calculatedCart = calculateCartTotals(items);
        setCart(calculatedCart);
        saveCartToStorage(items);
    }, [items]);

    const addToCart = useCallback((product: Product, quantity: number = 1) => {
        try {
            setItems((currentItems) => addToCartUtil(currentItems, product, quantity));
            return { success: true };
        } catch (error) {
            console.error('Error adding to cart:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Failed to add to cart',
            };
        }
    }, []);

    const removeFromCart = useCallback((productId: string) => {
        setItems((currentItems) => removeFromCartUtil(currentItems, productId));
    }, []);

    const updateQuantity = useCallback((productId: string, quantity: number) => {
        try {
            setItems((currentItems) => updateQuantityUtil(currentItems, productId, quantity));
            return { success: true };
        } catch (error) {
            console.error('Error updating quantity:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Failed to update quantity',
            };
        }
    }, []);

    const clearCart = useCallback(() => {
        setItems(clearCartUtil());
    }, []);

    const getItemQuantity = useCallback(
        (productId: string): number => {
            const item = items.find((item) => item.product.id === productId);
            return item?.quantity || 0;
        },
        [items],
    );

    const isInCart = useCallback(
        (productId: string): boolean => {
            return items.some((item) => item.product.id === productId);
        },
        [items],
    );

    const value = useMemo<CartContextValue>(
        () => ({
            items,
            cart,
            isLoading,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getItemQuantity,
            isInCart,
        }),
        [items, cart, isLoading, addToCart, removeFromCart, updateQuantity, clearCart, getItemQuantity, isInCart],
    );

    return createElement(CartContext.Provider, { value }, children as ReactNode);
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
