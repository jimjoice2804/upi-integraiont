"use client";

import { useState } from "react";
import { Product } from "@/lib/types/product";
import { formatCurrency, calculateDiscount } from "@/lib/utils/currency";
import { useCart } from "@/hooks/useCart";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    const result = addToCart(product, quantity);
    if (result.success) {
      alert(`Added ${quantity} ${product.name} to cart!`);
    } else {
      alert(result.error || "Failed to add to cart");
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Color Placeholder */}
      <div>
        {/* Main Display */}
        <div className="relative aspect-square overflow-hidden rounded-lg border bg-sky-200">
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-200 to-sky-300">
            <span className="text-6xl font-bold text-sky-600 opacity-20">
              {product.name.charAt(0)}
            </span>
          </div>
          {discount > 0 && (
            <div className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-sm font-bold text-white">
              {discount}% OFF
            </div>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div>
        {/* Category */}
        <p className="mb-2 text-sm font-medium uppercase text-gray-500">
          {product.category}
        </p>

        {/* Product Name */}
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          {product.name}
        </h1>

        {/* Rating */}
        {product.rating && (
          <div className="mb-4 flex items-center space-x-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.rating!)
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mb-6 flex items-baseline space-x-3">
          <span className="text-4xl font-bold text-gray-900">
            {formatCurrency(product.price, product.currency)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xl text-gray-500 line-through">
              {formatCurrency(product.originalPrice, product.currency)}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="mb-6 text-gray-600 leading-relaxed">
          {product.description}
        </p>

        {/* Specifications */}
        {product.specifications &&
          Object.keys(product.specifications).length > 0 && (
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-semibold text-gray-900">
                Specifications
              </h3>
              <dl className="space-y-2">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex text-sm">
                    <dt className="w-1/3 font-medium text-gray-600">{key}:</dt>
                    <dd className="w-2/3 text-gray-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

        {/* Stock Status */}
        <div className="mb-6">
          {product.inStock ? (
            <div className="flex items-center space-x-2">
              <div className="h-3 w-3 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium text-green-700">
                In Stock ({product.stock} available)
              </span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-500"></div>
              <span className="text-sm font-medium text-red-700">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Quantity Selector */}
        {product.inStock && (
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-900">
              Quantity
            </label>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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
              <span className="w-16 text-center text-lg font-semibold">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.stock}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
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
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>

        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
