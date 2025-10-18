// Payment configuration

export const PAYMENT_CONFIG = {
    // UPI Configuration
    upi: {
        merchantId: process.env.NEXT_PUBLIC_UPI_MERCHANT_ID || 'test_merchant',
        merchantName: process.env.NEXT_PUBLIC_UPI_MERCHANT_NAME || 'Test Store',
        merchantVPA: process.env.NEXT_PUBLIC_UPI_VPA || 'merchant@upi',
        // In production, use actual payment gateway credentials
        apiKey: process.env.UPI_API_KEY || '',
        apiSecret: process.env.UPI_API_SECRET || '',
        webhookSecret: process.env.UPI_WEBHOOK_SECRET || '',
    },

    // Currency settings
    currency: {
        code: 'INR',
        symbol: '₹',
        locale: 'en-IN',
    },

    // Payment gateway URLs
    gateway: {
        baseUrl: process.env.PAYMENT_GATEWAY_URL || 'https://api.example-payment-gateway.com',
        initiateEndpoint: '/v1/payment/initiate',
        verifyEndpoint: '/v1/payment/verify',
        webhookEndpoint: '/v1/webhook',
    },

    // Order configuration
    order: {
        prefix: 'ORD',
        expiryMinutes: 15, // Payment link expires after 15 minutes
    },

    // Callback URLs
    callbacks: {
        success: process.env.NEXT_PUBLIC_BASE_URL
            ? `${process.env.NEXT_PUBLIC_BASE_URL}/payment/success`
            : 'http://localhost:3000/payment/success',
        failure: process.env.NEXT_PUBLIC_BASE_URL
            ? `${process.env.NEXT_PUBLIC_BASE_URL}/payment/failure`
            : 'http://localhost:3000/payment/failure',
        webhook: process.env.NEXT_PUBLIC_BASE_URL
            ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/payment/webhook`
            : 'http://localhost:3000/api/payment/webhook',
    },

    // Feature flags
    features: {
        enableQRCode: true,
        enablePaymentLink: true,
        enableMultiplePaymentMethods: false, // Only UPI for now
        enableTestMode: process.env.NODE_ENV !== 'production',
    },

    // Timeout settings
    timeout: {
        paymentInitiate: 30000, // 30 seconds
        paymentVerify: 30000, // 30 seconds
        webhookResponse: 5000, // 5 seconds
    },
};

export default PAYMENT_CONFIG;
