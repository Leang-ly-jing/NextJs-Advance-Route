"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { ProductCardComponent } from "@/components/products/ProductCardComponent";
import { productType } from "@/lib/product-ts/product";

export function ProductModalComponent({uuid,thumbnail,name,priceOut}: productType) {
  return (
    <AlertDialog>
      

      <AlertDialogTrigger asChild>
        <div>
          <ProductCardComponent
            uuid={uuid}
            thumbnail={thumbnail}
            name={name}
            priceOut={priceOut}
          />
        </div>
      </AlertDialogTrigger>

  
      <AlertDialogContent>

        <AlertDialogTitle className="text-xl">
          {name}
        </AlertDialogTitle>

        <img
          src={thumbnail}
          alt={name}
          className="w-full h-60   mt-3"
        />
        <p>{}</p>
        <p className="text-2xl  mt-4">
          ${priceOut}
        </p>

      </AlertDialogContent>

    </AlertDialog>
  );
}