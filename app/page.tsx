import Link from "next/link";
import { getFeaturedProducts } from "@/lib/data/products";
import ProductGrid from "@/components/products/ProductGrid";

export default function Home() {
  const featuredProducts = getFeaturedProducts(8);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Shop Smart with UPI Payments
            </h1>
            <p className="mb-8 text-lg sm:text-xl text-blue-100">
              Discover amazing products and pay securely with UPI.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/products"
                className="rounded-lg bg-white px-8 py-3 font-semibold text-blue-600 shadow-lg transition-all hover:bg-blue-50"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>
    </div>
  );
}
