import { ProductCardComponent } from "@/components/products/ProductCardComponent";
import { ProductLoading } from "@/components/products/ProductLoading";
import { ProductModalComponent } from "@/components/products/ProductModalComponent";
import { productType } from "@/lib/product-ts/product";
import Link from "next/link";

// async function getProducts() {
//   const res = await fetch(`http://localhost:3000/api/products`, {
//     cache: "no-store",
//   });

//   if (!res.ok) throw new Error(` fail to fetch${res.status}`);
//   return res.json();
// }
async function getProducts() {
  try {
    const res = await fetch(`http://localhost:3000/api/products`, {
      cache: "no-store",
    });
    const data = await res?.json();
    console.log("Data from /dashboard/products", data);
    return data;
  } catch (error) {
    throw new Error("Failed to fetching data from /dashboard/products");
  }}
export default async function ProductPageRoute() {
  const { data: products } = await getProducts();

  return (
    <div>
      <div className="grid grid-cols-2">
        <Link href={"/dashboard/create"}>Create</Link>
        <Link href={"/dashboard/edit"}>Edit</Link>
      </div>
      <div className="grid grid-cols-3 gap-10 p-4">
        {products?.content.map(
          ({ uuid, thumbnail, priceOut, name }: productType) => (
            <ProductModalComponent
              key={uuid}
              uuid={uuid}
              thumbnail={thumbnail}
              priceOut={priceOut}
              name={name}
            />
          )
        )}
      </div>
    </div>
  );
}