// Payment related type definitions

export type PaymentStatus =
    | 'PENDING'
    | 'INITIATED'
    | 'PROCESSING'
    | 'SUCCESS'
    | 'FAILED'
    | 'CANCELLED'
    | 'REFUNDED';

export type PaymentMethod = 'UPI' | 'CARD' | 'NETBANKING' | 'WALLET' | 'COD';

export interface PaymentDetails {
    orderId: string;
    amount: number;
    currency: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    paymentMethod: PaymentMethod;
    status: PaymentStatus;
    createdAt: Date;
    updatedAt?: Date;
    completedAt?: Date;
}

export interface UPIPaymentDetails extends PaymentDetails {
    paymentMethod: 'UPI';
    upiId?: string;
    vpa?: string; // Virtual Payment Address
    transactionId?: string;
    qrCodeData?: string;
    paymentLink?: string;
}

export interface PaymentInitiateRequest {
    amount: number;
    currency: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    paymentMethod: PaymentMethod;
    orderId?: string;
    description?: string;
    callbackUrl?: string;
}

export interface PaymentInitiateResponse {
    success: boolean;
    orderId: string;
    paymentId: string;
    amount: number;
    currency: string;
    qrCode?: string;
    paymentLink?: string;
    transactionId?: string;
    message?: string;
    error?: string;
}

export interface PaymentVerifyRequest {
    orderId: string;
    paymentId: string;
    transactionId?: string;
}

export interface PaymentVerifyResponse {
    success: boolean;
    orderId: string;
    paymentId: string;
    status: PaymentStatus;
    amount: number;
    currency: string;
    transactionId?: string;
    completedAt?: Date;
    message?: string;
    error?: string;
}

export interface PaymentWebhookPayload {
    event: 'PAYMENT_SUCCESS' | 'PAYMENT_FAILED' | 'PAYMENT_PENDING';
    orderId: string;
    paymentId: string;
    transactionId?: string;
    status: PaymentStatus;
    amount: number;
    currency: string;
    timestamp: Date;
    signature?: string; // For webhook verification
}

export interface OrderDetails {
    orderId: string;
    items: Array<{
        productId: string;
        name: string;
        quantity: number;
        price: number;
    }>;
    customer: {
        name: string;
        email: string;
        phone: string;
        address?: string;
    };
    payment: PaymentDetails;
    subtotal: number;
    tax: number;
    shipping: number;
    discount: number;
    total: number;
    currency: string;
    status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
    createdAt: Date;
    updatedAt?: Date;
}
