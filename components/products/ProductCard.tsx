import Link from "next/link";
import { Product } from "@/lib/types/product";
import { formatCurrency, calculateDiscount } from "@/lib/utils/currency";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  return (
    <Link href={`/products/${product.id}`}>
      <div className="group relative overflow-hidden rounded-lg border bg-white transition-all hover:shadow-lg">
        {/* Product Color Placeholder */}
        <div className="relative aspect-square overflow-hidden bg-sky-200">
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-200 to-sky-300">
            <span className="text-4xl font-bold text-sky-600 opacity-20">
              {product.name.charAt(0)}
            </span>
          </div>

          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute left-2 top-2 rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
              {discount}% OFF
            </div>
          )}

          {/* Stock Badge */}
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <p className="mb-1 text-xs font-medium uppercase text-gray-500">
            {product.category}
          </p>

          {/* Product Name */}
          <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-blue-600">
            {product.name}
          </h3>

          {/* Rating */}
          {product.rating && (
            <div className="mb-2 flex items-center space-x-1">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-4 w-4 ${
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
              {product.reviews && (
                <span className="text-xs text-gray-500">
                  ({product.reviews})
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-bold text-gray-900">
              {formatCurrency(product.price, product.currency)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-500 line-through">
                {formatCurrency(product.originalPrice, product.currency)}
              </span>
            )}
          </div>

          {/* Stock Info */}
          {product.inStock && product.stock < 10 && (
            <p className="mt-2 text-xs text-orange-600">
              Only {product.stock} left in stock
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
