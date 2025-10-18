"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { usePayment } from "@/hooks/usePayment";
import CartSummary from "@/components/cart/CartSummary";
import UPIPaymentButton from "@/components/payment/UPIPaymentButton";
import { generateOrderId } from "@/lib/payment/upi";

export default function CheckoutPage() {
  const { cart } = useCart();
  const { initiatePayment } = usePayment();
  const router = useRouter();
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handlePayment = async () => {
    if (!cart) return;

    const orderId = generateOrderId();
    const result = await initiatePayment({
      amount: cart.total,
      currency: cart.currency,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.phone,
      paymentMethod: "UPI",
      orderId,
    });

    if (result?.success) {
      router.push(`/payment/success?orderId=${orderId}`);
    } else {
      router.push(`/payment/failure?orderId=${orderId}`);
    }
  };

  if (!cart || cart.items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-lg border bg-white p-6">
            <h2 className="mb-4 text-xl font-semibold">Customer Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, name: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, email: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border px-4 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone
                </label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, phone: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border px-4 py-2"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <CartSummary cart={cart} showCheckoutButton={false} />
          <UPIPaymentButton
            amount={cart.total}
            currency={cart.currency}
            orderId={generateOrderId()}
            onInitiatePayment={handlePayment}
            disabled={
              !customerInfo.name || !customerInfo.email || !customerInfo.phone
            }
          />
        </div>
      </div>
    </div>
  );
}
