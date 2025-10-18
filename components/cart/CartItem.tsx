"use client";

import Image from "next/image";
import Link from "next/link";
import { CartItem as CartItemType } from "@/lib/types/cart";
import { formatCurrency } from "@/lib/utils/currency";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

export default function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item;
  const itemTotal = product.price * quantity;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      onUpdateQuantity(product.id, newQuantity);
    }
  };

  return (
    <div className="flex gap-4 border-b pb-4 last:border-b-0">
      {/* Product Image */}
      <Link href={`/products/${product.id}`} className="flex-shrink-0">
        <div className="relative h-24 w-24 overflow-hidden rounded-lg border bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex justify-between">
            <div>
              <Link
                href={`/products/${product.id}`}
                className="text-sm font-semibold text-gray-900 hover:text-blue-600"
              >
                {product.name}
              </Link>
              <p className="mt-1 text-xs text-gray-500">{product.category}</p>
            </div>
            <button
              onClick={() => onRemove(product.id)}
              className="text-gray-400 hover:text-red-600"
              aria-label="Remove item"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          {/* Quantity Selector */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 bg-white hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 12H4"
                />
              </svg>
            </button>
            <span className="w-12 text-center text-sm font-medium">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= product.stock}
              className="flex h-8 w-8 items-center justify-center rounded border border-gray-300 bg-white hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-sm font-bold text-gray-900">
              {formatCurrency(itemTotal, product.currency)}
            </p>
            <p className="text-xs text-gray-500">
              {formatCurrency(product.price, product.currency)} each
            </p>
          </div>
        </div>

        {/* Stock Warning */}
        {quantity >= product.stock && (
          <p className="mt-2 text-xs text-orange-600">
            Maximum quantity reached
          </p>
        )}
      </div>
    </div>
  );
}
