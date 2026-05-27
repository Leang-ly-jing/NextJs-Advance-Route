import { ProductLoading } from "@/components/products/ProductLoading";

export default function Loading() {
  return (
    <div className="grid grid-cols-3 gap-10 p-4">
      {Array.from({ length: 6 }).map((_, index) => (
        <ProductLoading key={index} />
      ))}
    </div>
  );
}