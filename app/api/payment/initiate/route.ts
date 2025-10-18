import { NextRequest, NextResponse } from 'next/server';
import { initiateUPIPayment } from '@/lib/payment/upi';
import { PaymentInitiateRequest } from '@/lib/types/payment';

export async function POST(request: NextRequest) {
    try {
        const body: PaymentInitiateRequest = await request.json();

        const result = await initiateUPIPayment(body);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Payment initiation API error:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to process payment request',
                orderId: '',
                paymentId: '',
                amount: 0,
                currency: 'INR',
            },
            { status: 500 }
        );
    }
}
