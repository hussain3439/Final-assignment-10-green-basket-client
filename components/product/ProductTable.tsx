"use client"

import Image from "next/image"
import type { IProduct } from "@/types/type"
import ProductActions from "./ProductAction"

const HEADINGS = ["Image", "Store", "Product", "Category", "Description", "Price", "Unit", "Stock", "Action"]

export function ProductTable({ products }: { products: IProduct[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-background">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="bg-green-50 dark:bg-muted">
          <tr>
            {HEADINGS.map((heading) => (
              <th key={heading} className="px-4 py-3 font-medium text-muted-foreground">
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {products.map((product) => {
            const hasDiscount =
              !!product.discountedPrice && product.discountedPrice < product.price

            return (
              <tr key={product._id} className="border-t hover:bg-muted/50">
                <td className="px-4 py-3">
                  <Image
                    src={product.productImage}
                    alt={product.productName}
                    width={40}
                    height={40}
                    className="size-10 rounded-lg object-cover"
                  />
                </td>
                <td className="px-4 py-3">{product.storeName}</td>
                <td className="px-4 py-3 font-medium">{product.productName}</td>
                <td className="px-4 py-3">{product.category}</td>
                <td className="max-w-48 truncate px-4 py-3 text-muted-foreground">
                  {product.description}
                </td>
                <td className="px-4 py-3">
                  <span className="font-semibold text-green-600">
                    ${(hasDiscount ? product.discountedPrice! : product.price).toFixed(2)}
                  </span>
                  {hasDiscount && (
                    <span className="ml-2 text-xs text-muted-foreground line-through">
                      ${product.price.toFixed(2)}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">{product.unit}</td>
                <td className="px-4 py-3">
                  {product.stockQuantity > 0 ? (
                    product.stockQuantity
                  ) : (
                    <span className="text-destructive">Out of Stock</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <ProductActions product={product} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}