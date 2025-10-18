'use client';

import { useState, useCallback } from 'react';
import {
    PaymentInitiateRequest,
    PaymentInitiateResponse,
    PaymentVerifyRequest,
    PaymentVerifyResponse,
    PaymentStatus
} from '@/lib/types/payment';

export function usePayment() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentData, setPaymentData] = useState<PaymentInitiateResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const initiatePayment = useCallback(async (request: PaymentInitiateRequest): Promise<PaymentInitiateResponse | null> => {
        setIsProcessing(true);
        setError(null);

        try {
            const response = await fetch('/api/payment/initiate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            });

            const data: PaymentInitiateResponse = await response.json();

            if (data.success) {
                setPaymentData(data);
                return data;
            } else {
                setError(data.error || 'Failed to initiate payment');
                return null;
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMessage);
            console.error('Payment initiation error:', err);
            return null;
        } finally {
            setIsProcessing(false);
        }
    }, []);

    const verifyPayment = useCallback(async (request: PaymentVerifyRequest): Promise<PaymentVerifyResponse | null> => {
        setIsProcessing(true);
        setError(null);

        try {
            const response = await fetch('/api/payment/verify', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            });

            const data: PaymentVerifyResponse = await response.json();

            if (!data.success) {
                setError(data.error || 'Failed to verify payment');
            }

            return data;
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An error occurred';
            setError(errorMessage);
            console.error('Payment verification error:', err);
            return null;
        } finally {
            setIsProcessing(false);
        }
    }, []);

    const resetPayment = useCallback(() => {
        setPaymentData(null);
        setError(null);
        setIsProcessing(false);
    }, []);

    return {
        isProcessing,
        paymentData,
        error,
        initiatePayment,
        verifyPayment,
        resetPayment,
    };
}
