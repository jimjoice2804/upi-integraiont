"use client";

import { PaymentStatus as PaymentStatusType } from "@/lib/types/payment";
import { getPaymentStatusInfo } from "@/lib/payment/upi";
import { formatCurrency } from "@/lib/utils/currency";

interface PaymentStatusProps {
  status: PaymentStatusType;
  orderId: string;
  amount: number;
  currency?: string;
  transactionId?: string;
  onRetry?: () => void;
  onViewOrder?: () => void;
}

export default function PaymentStatus({
  status,
  orderId,
  amount,
  currency = "INR",
  transactionId,
  onRetry,
  onViewOrder,
}: PaymentStatusProps) {
  const statusInfo = getPaymentStatusInfo(status);

  const getIcon = () => {
    switch (status) {
      case "SUCCESS":
        return (
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-10 w-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        );
      case "FAILED":
        return (
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
            <svg
              className="h-10 w-10 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        );
      case "PENDING":
      case "INITIATED":
      case "PROCESSING":
        return (
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
            <svg
              className="h-10 w-10 animate-spin text-blue-600"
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
          </div>
        );
      default:
        return (
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
            <svg
              className="h-10 w-10 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        );
    }
  };

  const getBackgroundColor = () => {
    switch (status) {
      case "SUCCESS":
        return "bg-green-50";
      case "FAILED":
        return "bg-red-50";
      case "PENDING":
      case "INITIATED":
      case "PROCESSING":
        return "bg-blue-50";
      default:
        return "bg-gray-50";
    }
  };

  const getTextColor = () => {
    switch (status) {
      case "SUCCESS":
        return "text-green-900";
      case "FAILED":
        return "text-red-900";
      case "PENDING":
      case "INITIATED":
      case "PROCESSING":
        return "text-blue-900";
      default:
        return "text-gray-900";
    }
  };

  return (
    <div className={`rounded-lg border p-8 ${getBackgroundColor()}`}>
      <div className="text-center">
        {/* Icon */}
        {getIcon()}

        {/* Status Label */}
        <h2 className={`mt-6 text-2xl font-bold ${getTextColor()}`}>
          {statusInfo.label}
        </h2>

        {/* Description */}
        <p className="mt-2 text-gray-600">{statusInfo.description}</p>

        {/* Amount */}
        <div className="mt-6 rounded-lg bg-white p-4">
          <p className="text-sm text-gray-600">Amount</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">
            {formatCurrency(amount, currency)}
          </p>
        </div>

        {/* Order Details */}
        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Order ID:</span>
            <span className="font-medium text-gray-900">{orderId}</span>
          </div>
          {transactionId && (
            <div className="flex justify-between">
              <span>Transaction ID:</span>
              <span className="font-medium text-gray-900">{transactionId}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 space-y-3">
          {status === "SUCCESS" && onViewOrder && (
            <button
              onClick={onViewOrder}
              className="w-full rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
            >
              View Order Details
            </button>
          )}

          {status === "FAILED" && onRetry && (
            <button
              onClick={onRetry}
              className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Try Again
            </button>
          )}

          {(status === "PENDING" || status === "PROCESSING") && (
            <div className="rounded-lg bg-yellow-50 p-4">
              <p className="text-sm text-yellow-800">
                Please wait while we verify your payment...
              </p>
            </div>
          )}
        </div>

        {/* Help Text */}
        <p className="mt-6 text-xs text-gray-500">
          {status === "FAILED"
            ? "If amount was deducted, it will be refunded within 5-7 business days."
            : "For any queries, please contact our support team."}
        </p>
      </div>
    </div>
  );
}
