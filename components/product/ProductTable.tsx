"use client"

import { Trash2, Edit3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { IProduct } from "@/types/type"
import Image from "next/image"

interface ProductTableProps {
  products: IProduct[]
  onEdit: (product: IProduct) => void
  onDelete: (productId: string) => void
}

const hasDiscount = (p: IProduct) =>
  typeof p.discountedPrice === "number" &&
  p.discountedPrice > 0 &&
  p.discountedPrice < p.price

export function ProductTable({
  products,
  onEdit,
  onDelete,
}: ProductTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left border-collapse">
        <thead>
          <tr className="border-b border-green-200 bg-green-50">
            <th className="px-4 py-3 font-medium text-muted-foreground">Image</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Store Name</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Product Name</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Category</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Description</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Price</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Discounted Price</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Unit</th>
            <th className="px-4 py-3 font-medium text-muted-foreground">Stock</th>
            <th className="px-4 py-3 font-medium text-muted-foreground text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const disc = hasDiscount(product)
            const sellingPrice = disc
              ? product.discountedPrice ?? product.price
              : product.price
            const inStock = product.stockQuantity > 0
            return (
              <tr
                key={product._id}
                className="border-b border-green-100 hover:bg-green-50 transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Image
                      src={product.productImage}
                      alt={product.productName}
                      width={12}
                      height={12}
                      className="size-10 rounded-lg object-cover"
                    />
                    <span className="text-xs font-medium">{product.storeName}</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-medium text-foreground">
                  {product.storeName}
                </td>
                <td className="px-4 py-3 font-medium text-foreground">
                  {product.productName}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium border-green-200 text-green-700 bg-green-50">
                    {product.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground line-clamp-1">
                  {product.description}
                </td>
                <td className="px-4 py-3 font-semibold text-green-600">
                  ${sellingPrice.toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  {disc ? (
                    <span className="text-xs text-muted-foreground line-through">
                      ${product.price.toFixed(2)}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {product.unit}
                </td>
                <td className="px-4 py-3">
                  <span className={`font-medium ${inStock ? "text-green-600" : "text-destructive"}`}>
                    {inStock ? product.stockQuantity : "Out of Stock"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(product)}
                    className="mr-2"
                  >
                    <Edit3 className="mr-1.5 size-4" /> Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(product._id)}
                  >
                    <Trash2 className="mr-1.5 size-4" /> Delete
                  </Button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
