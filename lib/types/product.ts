// Product related type definitions

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice?: number; // For showing discounts
    currency: string;
    category: string;
    image: string;
    images?: string[]; // Multiple product images
    stock: number;
    inStock: boolean;
    rating?: number;
    reviews?: number;
    tags?: string[];
    specifications?: Record<string, string>;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ProductCategory {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
}

export interface ProductFilter {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    search?: string;
    sortBy?: 'price-asc' | 'price-desc' | 'name' | 'rating' | 'newest';
}
