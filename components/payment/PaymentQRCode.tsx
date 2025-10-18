"use client";

import { useEffect, useRef } from "react";
import QRCode from "qrcode";

interface PaymentQRCodeProps {
  upiString: string;
  orderId: string;
  amount: number;
}

export default function PaymentQRCode({
  upiString,
  orderId,
  amount,
}: PaymentQRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current && upiString) {
      QRCode.toCanvas(
        canvasRef.current,
        upiString,
        {
          width: 300,
          margin: 2,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        },
        (error) => {
          if (error) {
            console.error("Error generating QR code:", error);
          }
        }
      );
    }
  }, [upiString]);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiString);
    // You could add a toast notification here
  };

  return (
    <div className="space-y-4">
      {/* QR Code Container */}
      <div className="rounded-lg border bg-white p-6">
        <div className="text-center">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            Scan QR Code to Pay
          </h3>
          <p className="mb-4 text-sm text-gray-600">
            Use any UPI app to scan and pay
          </p>

          {/* QR Code */}
          <div className="mx-auto mb-4 flex items-center justify-center rounded-lg bg-white p-4">
            <canvas ref={canvasRef} className="rounded-lg shadow-sm" />
          </div>

          {/* Order Details */}
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              Order ID:{" "}
              <span className="font-medium text-gray-900">{orderId}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center space-x-4">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-sm font-medium text-gray-500">OR</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      {/* Manual UPI ID Entry */}
      <div className="rounded-lg border bg-gray-50 p-4">
        <p className="mb-3 text-sm font-medium text-gray-900">
          Enter UPI ID manually:
        </p>
        <div className="flex space-x-2">
          <input
            type="text"
            value={upiString}
            readOnly
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-mono text-gray-700"
          />
          <button
            onClick={handleCopyUPI}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Copy
          </button>
        </div>
      </div>

      {/* Instructions */}
      <div className="rounded-lg bg-blue-50 p-4">
        <h4 className="mb-2 text-sm font-semibold text-blue-900">
          How to pay:
        </h4>
        <ol className="space-y-2 text-sm text-blue-800">
          <li className="flex items-start">
            <span className="mr-2 font-bold">1.</span>
            <span>Open any UPI app (GPay, PhonePe, Paytm, etc.)</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 font-bold">2.</span>
            <span>Scan the QR code or enter UPI ID</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 font-bold">3.</span>
            <span>Verify the amount and complete the payment</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2 font-bold">4.</span>
            <span>
              You'll be redirected automatically once payment is confirmed
            </span>
          </li>
        </ol>
      </div>

      {/* Timer */}
      <div className="rounded-lg border border-orange-200 bg-orange-50 p-3">
        <div className="flex items-center space-x-2 text-sm text-orange-800">
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="font-medium">
            Complete payment within 15 minutes
          </span>
        </div>
      </div>
    </div>
  );
}
