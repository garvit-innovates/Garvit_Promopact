import { ProductDetails } from "@/components/products/ProductDetails";

export function ProductDetailPage({ product, relatedProducts }) {
  return <ProductDetails product={product} relatedProducts={relatedProducts} />;
}
