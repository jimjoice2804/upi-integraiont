import { products } from "@/lib/data/products";
import ProductGrid from "@/components/products/ProductGrid";

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
        <p className="mt-2 text-gray-600">Browse our complete collection</p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
