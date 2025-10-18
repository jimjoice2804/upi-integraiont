// UPI Payment Integration Logic

import {
    PaymentInitiateRequest,
    PaymentInitiateResponse,
    PaymentVerifyRequest,
    PaymentVerifyResponse,
    PaymentStatus,
    UPIPaymentDetails
} from '../types/payment';
import PAYMENT_CONFIG from './config';

/**
 * Generate a unique order ID
 */
export const generateOrderId = (): string => {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${PAYMENT_CONFIG.order.prefix}-${timestamp}-${random}`;
};

/**
 * Generate UPI payment string for QR code
 * Format: upi://pay?pa=VPA&pn=NAME&am=AMOUNT&cu=CURRENCY&tn=NOTE
 */
export const generateUPIString = (params: {
    vpa: string;
    name: string;
    amount: number;
    currency: string;
    transactionNote: string;
    transactionId: string;
}): string => {
    const upiParams = new URLSearchParams({
        pa: params.vpa, // Payee VPA (Virtual Payment Address)
        pn: params.name, // Payee Name
        am: params.amount.toString(), // Amount
        cu: params.currency, // Currency
        tn: params.transactionNote, // Transaction Note
        tr: params.transactionId, // Transaction Reference ID
    });

    return `upi://pay?${upiParams.toString()}`;
};

/**
 * Generate UPI payment link
 */
export const generateUPIPaymentLink = (params: {
    vpa: string;
    name: string;
    amount: number;
    currency: string;
    transactionNote: string;
    transactionId: string;
}): string => {
    // In production, this would be a deep link to payment apps
    return generateUPIString(params);
};

/**
 * Initiate UPI payment (Mock implementation)
 * In production, this would call actual payment gateway API
 */
export const initiateUPIPayment = async (
    request: PaymentInitiateRequest
): Promise<PaymentInitiateResponse> => {
    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Generate IDs
        const orderId = request.orderId || generateOrderId();
        const paymentId = `PAY-${Date.now()}`;
        const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        // Generate UPI string for QR code
        const upiString = generateUPIString({
            vpa: PAYMENT_CONFIG.upi.merchantVPA,
            name: PAYMENT_CONFIG.upi.merchantName,
            amount: request.amount,
            currency: request.currency,
            transactionNote: `Payment for order ${orderId}`,
            transactionId: transactionId,
        });

        // In test mode, return mock data
        if (PAYMENT_CONFIG.features.enableTestMode) {
            return {
                success: true,
                orderId,
                paymentId,
                amount: request.amount,
                currency: request.currency,
                qrCode: upiString,
                paymentLink: upiString,
                transactionId,
                message: 'Payment initiated successfully (Test Mode)',
            };
        }

        // In production, make actual API call to payment gateway
        // const response = await fetch(`${PAYMENT_CONFIG.gateway.baseUrl}${PAYMENT_CONFIG.gateway.initiateEndpoint}`, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Bearer ${PAYMENT_CONFIG.upi.apiKey}`,
        //   },
        //   body: JSON.stringify(request),
        // });
        // const data = await response.json();
        // return data;

        return {
            success: true,
            orderId,
            paymentId,
            amount: request.amount,
            currency: request.currency,
            qrCode: upiString,
            paymentLink: upiString,
            transactionId,
            message: 'Payment initiated successfully',
        };
    } catch (error) {
        console.error('Error initiating payment:', error);
        return {
            success: false,
            orderId: request.orderId || '',
            paymentId: '',
            amount: request.amount,
            currency: request.currency,
            error: error instanceof Error ? error.message : 'Failed to initiate payment',
        };
    }
};

/**
 * Verify UPI payment status (Mock implementation)
 * In production, this would call actual payment gateway API
 */
export const verifyUPIPayment = async (
    request: PaymentVerifyRequest
): Promise<PaymentVerifyResponse> => {
    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // In test mode, simulate random success/failure
        if (PAYMENT_CONFIG.features.enableTestMode) {
            // 80% success rate in test mode
            const isSuccess = Math.random() > 0.2;
            const status: PaymentStatus = isSuccess ? 'SUCCESS' : 'FAILED';

            return {
                success: isSuccess,
                orderId: request.orderId,
                paymentId: request.paymentId,
                status,
                amount: 0, // Would be fetched from database
                currency: 'INR',
                transactionId: request.transactionId,
                completedAt: isSuccess ? new Date() : undefined,
                message: isSuccess ? 'Payment successful (Test Mode)' : 'Payment failed (Test Mode)',
            };
        }

        // In production, make actual API call to payment gateway
        // const response = await fetch(`${PAYMENT_CONFIG.gateway.baseUrl}${PAYMENT_CONFIG.gateway.verifyEndpoint}`, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Bearer ${PAYMENT_CONFIG.upi.apiKey}`,
        //   },
        //   body: JSON.stringify(request),
        // });
        // const data = await response.json();
        // return data;

        return {
            success: false,
            orderId: request.orderId,
            paymentId: request.paymentId,
            status: 'PENDING',
            amount: 0,
            currency: 'INR',
            message: 'Payment verification not implemented',
        };
    } catch (error) {
        console.error('Error verifying payment:', error);
        return {
            success: false,
            orderId: request.orderId,
            paymentId: request.paymentId,
            status: 'FAILED',
            amount: 0,
            currency: 'INR',
            error: error instanceof Error ? error.message : 'Failed to verify payment',
        };
    }
};

/**
 * Get payment status label and color for UI
 */
export const getPaymentStatusInfo = (status: PaymentStatus): {
    label: string;
    color: string;
    description: string;
} => {
    switch (status) {
        case 'SUCCESS':
            return {
                label: 'Success',
                color: 'green',
                description: 'Payment completed successfully',
            };
        case 'FAILED':
            return {
                label: 'Failed',
                color: 'red',
                description: 'Payment failed. Please try again.',
            };
        case 'PENDING':
            return {
                label: 'Pending',
                color: 'yellow',
                description: 'Payment is being processed',
            };
        case 'INITIATED':
            return {
                label: 'Initiated',
                color: 'blue',
                description: 'Payment initiated. Waiting for confirmation.',
            };
        case 'PROCESSING':
            return {
                label: 'Processing',
                color: 'blue',
                description: 'Payment is being processed',
            };
        case 'CANCELLED':
            return {
                label: 'Cancelled',
                color: 'gray',
                description: 'Payment was cancelled',
            };
        case 'REFUNDED':
            return {
                label: 'Refunded',
                color: 'orange',
                description: 'Payment has been refunded',
            };
        default:
            return {
                label: 'Unknown',
                color: 'gray',
                description: 'Unknown payment status',
            };
    }
};

/**
 * Validate webhook signature (for security)
 */
export const validateWebhookSignature = (
    payload: string,
    signature: string,
    secret: string
): boolean => {
    // In production, implement proper signature verification
    // Example using HMAC SHA256:
    // const crypto = require('crypto');
    // const expectedSignature = crypto
    //   .createHmac('sha256', secret)
    //   .update(payload)
    //   .digest('hex');
    // return signature === expectedSignature;

    return true; // Mock implementation
};
