import { notFound } from "next/navigation";
import { getProductById } from "@/lib/data/products";
import ProductDetails from "@/components/products/ProductDetails";

export default async function ProductDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const product = getProductById(params.id);
  if (!product) notFound();
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <ProductDetails product={product} />
    </div>
  );
}
