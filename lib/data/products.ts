// Mock product data for testing

import { Product, ProductCategory } from '../types/product';

export const categories: ProductCategory[] = [
    {
        id: 'electronics',
        name: 'Electronics',
        slug: 'electronics',
        description: 'Gadgets and electronic devices',
    },
    {
        id: 'fashion',
        name: 'Fashion',
        slug: 'fashion',
        description: 'Clothing and accessories',
    },
    {
        id: 'home',
        name: 'Home & Living',
        slug: 'home',
        description: 'Home decor and essentials',
    },
    {
        id: 'books',
        name: 'Books',
        slug: 'books',
        description: 'Books and magazines',
    },
];

export const products: Product[] = [
    {
        id: 'prod-001',
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Crystal clear sound quality with deep bass and comfortable ear cushions.',
        price: 2999,
        originalPrice: 4999,
        currency: 'INR',
        category: 'electronics',
        image: '/products/headphones.jpg',
        images: ['/products/headphones.jpg', '/products/headphones-2.jpg'],
        stock: 25,
        inStock: true,
        rating: 4.5,
        reviews: 128,
        tags: ['wireless', 'bluetooth', 'noise-cancelling'],
        specifications: {
            'Battery Life': '30 hours',
            'Bluetooth Version': '5.0',
            'Weight': '250g',
            'Charging Time': '2 hours',
        },
    },
    {
        id: 'prod-002',
        name: 'Smart Fitness Watch',
        description: 'Track your fitness goals with this advanced smartwatch. Features heart rate monitoring, sleep tracking, and 20+ sport modes.',
        price: 3499,
        originalPrice: 5999,
        currency: 'INR',
        category: 'electronics',
        image: '/products/smartwatch.jpg',
        stock: 40,
        inStock: true,
        rating: 4.3,
        reviews: 95,
        tags: ['fitness', 'smartwatch', 'health'],
        specifications: {
            'Display': '1.4" AMOLED',
            'Battery Life': '7 days',
            'Water Resistance': '5 ATM',
            'Sensors': 'Heart Rate, SpO2, Accelerometer',
        },
    },
    {
        id: 'prod-003',
        name: 'Classic Cotton T-Shirt',
        description: 'Comfortable 100% cotton t-shirt perfect for everyday wear. Available in multiple colors with a modern fit.',
        price: 499,
        originalPrice: 799,
        currency: 'INR',
        category: 'fashion',
        image: '/products/tshirt.jpg',
        stock: 100,
        inStock: true,
        rating: 4.6,
        reviews: 234,
        tags: ['cotton', 'casual', 'comfortable'],
        specifications: {
            'Material': '100% Cotton',
            'Fit': 'Regular',
            'Care': 'Machine Washable',
            'Available Sizes': 'S, M, L, XL, XXL',
        },
    },
    {
        id: 'prod-004',
        name: 'Portable Bluetooth Speaker',
        description: '360-degree sound with powerful bass. Waterproof design perfect for outdoor adventures. 12-hour battery life.',
        price: 1999,
        originalPrice: 3499,
        currency: 'INR',
        category: 'electronics',
        image: '/products/speaker.jpg',
        stock: 15,
        inStock: true,
        rating: 4.4,
        reviews: 76,
        tags: ['bluetooth', 'portable', 'waterproof'],
        specifications: {
            'Power Output': '20W',
            'Battery Life': '12 hours',
            'Water Rating': 'IPX7',
            'Bluetooth Range': '10m',
        },
    },
    {
        id: 'prod-005',
        name: 'Ergonomic Office Chair',
        description: 'Premium ergonomic office chair with lumbar support, adjustable height, and breathable mesh back. Perfect for long working hours.',
        price: 8999,
        originalPrice: 14999,
        currency: 'INR',
        category: 'home',
        image: '/products/chair.jpg',
        stock: 8,
        inStock: true,
        rating: 4.7,
        reviews: 152,
        tags: ['furniture', 'office', 'ergonomic'],
        specifications: {
            'Material': 'Mesh & Steel Frame',
            'Weight Capacity': '120 kg',
            'Adjustable': 'Height, Armrest, Recline',
            'Warranty': '2 years',
        },
    },
    {
        id: 'prod-006',
        name: 'Stainless Steel Water Bottle',
        description: 'Double-walled insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof.',
        price: 699,
        originalPrice: 1199,
        currency: 'INR',
        category: 'home',
        image: '/products/bottle.jpg',
        stock: 60,
        inStock: true,
        rating: 4.8,
        reviews: 312,
        tags: ['insulated', 'eco-friendly', 'portable'],
        specifications: {
            'Capacity': '750ml',
            'Material': 'Stainless Steel 304',
            'Insulation': 'Double-walled',
            'Dimensions': '27cm x 7.5cm',
        },
    },
    {
        id: 'prod-007',
        name: 'Programming JavaScript Book',
        description: 'Comprehensive guide to modern JavaScript programming. Covers ES6+, async programming, and best practices. Perfect for beginners and intermediate developers.',
        price: 599,
        originalPrice: 899,
        currency: 'INR',
        category: 'books',
        image: '/products/js-book.jpg',
        stock: 30,
        inStock: true,
        rating: 4.6,
        reviews: 89,
        tags: ['programming', 'javascript', 'education'],
        specifications: {
            'Pages': '450',
            'Publisher': 'Tech Books Publishing',
            'Edition': '3rd Edition',
            'Language': 'English',
        },
    },
    {
        id: 'prod-008',
        name: 'Wireless Mouse',
        description: 'Compact wireless mouse with silent clicks and precision tracking. Long battery life up to 18 months.',
        price: 599,
        originalPrice: 999,
        currency: 'INR',
        category: 'electronics',
        image: '/products/mouse.jpg',
        stock: 45,
        inStock: true,
        rating: 4.2,
        reviews: 167,
        tags: ['wireless', 'computer', 'accessories'],
        specifications: {
            'DPI': '1000',
            'Battery Life': '18 months',
            'Connectivity': '2.4GHz Wireless',
            'Buttons': '3',
        },
    },
    {
        id: 'prod-009',
        name: 'Yoga Mat Premium',
        description: 'Extra thick 8mm yoga mat with superior cushioning and non-slip surface. Includes carrying strap.',
        price: 1299,
        originalPrice: 2199,
        currency: 'INR',
        category: 'home',
        image: '/products/yoga-mat.jpg',
        stock: 22,
        inStock: true,
        rating: 4.5,
        reviews: 143,
        tags: ['fitness', 'yoga', 'exercise'],
        specifications: {
            'Thickness': '8mm',
            'Material': 'TPE (Non-toxic)',
            'Dimensions': '183cm x 61cm',
            'Weight': '1.2kg',
        },
    },
    {
        id: 'prod-010',
        name: 'LED Desk Lamp',
        description: 'Modern LED desk lamp with adjustable brightness and color temperature. Touch control and USB charging port.',
        price: 1499,
        originalPrice: 2499,
        currency: 'INR',
        category: 'home',
        image: '/products/desk-lamp.jpg',
        stock: 18,
        inStock: true,
        rating: 4.4,
        reviews: 91,
        tags: ['lighting', 'desk', 'led'],
        specifications: {
            'Power': '12W LED',
            'Color Temperature': '3000K-6500K',
            'Brightness Levels': '5',
            'USB Port': 'Yes (5V/1A)',
        },
    },
];

// Helper function to get product by ID
export const getProductById = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
};

// Helper function to get products by category
export const getProductsByCategory = (category: string): Product[] => {
    return products.filter(product => product.category === category);
};

// Helper function to search products
export const searchProducts = (query: string): Product[] => {
    const lowercaseQuery = query.toLowerCase();
    return products.filter(
        product =>
            product.name.toLowerCase().includes(lowercaseQuery) ||
            product.description.toLowerCase().includes(lowercaseQuery) ||
            product.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    );
};

// Helper function to get featured products (based on rating)
export const getFeaturedProducts = (limit: number = 4): Product[] => {
    return [...products]
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, limit);
};
