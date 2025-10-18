"use client";

import { useState } from "react";

interface CartButtonProps {
  productId: string;
  productName: string;
  inStock: boolean;
  onAddToCart: () => void;
}

export default function CartButton({
  productId,
  productName,
  inStock,
  onAddToCart,
}: CartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleClick = async () => {
    if (!inStock || isAdding) return;

    setIsAdding(true);

    try {
      onAddToCart();

      // Show success state
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  if (!inStock) {
    return (
      <button
        disabled
        className="flex w-full items-center justify-center space-x-2 rounded-lg bg-gray-300 px-6 py-3 font-semibold text-gray-500 cursor-not-allowed"
      >
        <span>Out of Stock</span>
      </button>
    );
  }

  if (showSuccess) {
    return (
      <button
        disabled
        className="flex w-full items-center justify-center space-x-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white"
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
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span>Added to Cart!</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isAdding}
      className="flex w-full items-center justify-center space-x-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-blue-400"
    >
      {isAdding ? (
        <>
          <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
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
          <span>Adding...</span>
        </>
      ) : (
        <>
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
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <span>Add to Cart</span>
        </>
      )}
    </button>
  );
}
