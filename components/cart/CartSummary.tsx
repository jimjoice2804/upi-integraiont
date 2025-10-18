import { Cart } from "@/lib/types/cart";
import { formatCurrency } from "@/lib/utils/currency";

interface CartSummaryProps {
  cart: Cart;
  onCheckout?: () => void;
  showCheckoutButton?: boolean;
}

export default function CartSummary({
  cart,
  onCheckout,
  showCheckoutButton = true,
}: CartSummaryProps) {
  const { subtotal, tax, shipping, discount, total, currency, totalItems } =
    cart;

  return (
    <div className="rounded-lg border bg-gray-50 p-6">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">
        Order Summary
      </h2>

      <div className="space-y-3">
        {/* Items Count */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Items ({totalItems})</span>
          <span className="font-medium text-gray-900">
            {formatCurrency(subtotal, currency)}
          </span>
        </div>

        {/* Tax */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">
            Tax ({Math.round(cart.taxRate * 100)}% GST)
          </span>
          <span className="font-medium text-gray-900">
            {formatCurrency(tax, currency)}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium text-gray-900">
            {shipping === 0 ? (
              <span className="text-green-600">FREE</span>
            ) : (
              formatCurrency(shipping, currency)
            )}
          </span>
        </div>

        {/* Discount */}
        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Discount</span>
            <span className="font-medium text-green-600">
              -{formatCurrency(discount, currency)}
            </span>
          </div>
        )}

        {/* Divider */}
        <div className="border-t pt-3">
          <div className="flex justify-between">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(total, currency)}
            </span>
          </div>
        </div>
      </div>

      {/* Free Shipping Message */}
      {shipping > 0 && subtotal < 500 && (
        <div className="mt-4 rounded-lg bg-blue-50 p-3">
          <p className="text-xs text-blue-800">
            Add {formatCurrency(500 - subtotal, currency)} more for FREE
            shipping!
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-blue-200">
            <div
              className="h-full bg-blue-600 transition-all"
              style={{ width: `${(subtotal / 500) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Checkout Button */}
      {showCheckoutButton && (
        <button
          onClick={onCheckout}
          disabled={totalItems === 0}
          className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
        >
          Proceed to Checkout
        </button>
      )}

      {/* Security Badge */}
      <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-gray-500">
        <svg
          className="h-4 w-4 text-green-600"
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
        <span>Secure Checkout</span>
      </div>
    </div>
  );
}
