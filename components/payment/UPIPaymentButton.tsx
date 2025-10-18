"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/utils/currency";

interface UPIPaymentButtonProps {
  amount: number;
  currency?: string;
  orderId: string;
  onInitiatePayment: () => Promise<void>;
  disabled?: boolean;
}

export default function UPIPaymentButton({
  amount,
  currency = "INR",
  orderId,
  onInitiatePayment,
  disabled = false,
}: UPIPaymentButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await onInitiatePayment();
    } catch (error) {
      console.error("Payment initiation error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Payment Amount Display */}
      <div className="rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
        <p className="text-sm font-medium opacity-90">Total Amount</p>
        <p className="mt-1 text-4xl font-bold">
          {formatCurrency(amount, currency)}
        </p>
        <p className="mt-2 text-xs opacity-75">Order ID: {orderId}</p>
      </div>

      {/* UPI Payment Button */}
      <button
        onClick={handlePayment}
        disabled={disabled || isProcessing}
        className="group relative w-full overflow-hidden rounded-lg bg-gradient-to-r from-green-600 to-green-700 px-6 py-4 font-semibold text-white shadow-lg transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:from-gray-400 disabled:to-gray-500"
      >
        <div className="flex items-center justify-center space-x-3">
          {isProcessing ? (
            <>
              <svg
                className="h-6 w-6 animate-spin"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span className="text-lg">Processing Payment...</span>
            </>
          ) : (
            <>
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-lg">Pay with UPI</span>
            </>
          )}
        </div>
      </button>

      {/* UPI Apps Info */}
      <div className="rounded-lg border bg-gray-50 p-4">
        <p className="mb-3 text-sm font-medium text-gray-700">
          Supported UPI Apps:
        </p>
        <div className="grid grid-cols-4 gap-3">
          {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
            <div
              key={app}
              className="flex flex-col items-center justify-center rounded-lg bg-white p-2 shadow-sm"
            >
              <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                {app[0]}
              </div>
              <span className="text-xs text-gray-600">{app}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security Note */}
      <div className="flex items-start space-x-2 rounded-lg bg-blue-50 p-3">
        <svg
          className="h-5 w-5 flex-shrink-0 text-blue-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>
        <div>
          <p className="text-xs font-medium text-blue-900">Secure Payment</p>
          <p className="mt-1 text-xs text-blue-700">
            Your payment information is encrypted and secure
          </p>
        </div>
      </div>
    </div>
  );
}
