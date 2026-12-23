"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { IProduct } from "@/types/type"
import { ProductTable } from "./ProductTable"
import UpdateProduct from "./UpdateProduct"
import ProductDeleteDialogue from "./ProductDeleteDialogue"

interface ProductManagerProps {
  products: IProduct[]
}

export function ProductManager({ products }: ProductManagerProps) {
  const router = useRouter()
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null)
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null)

  const handleEdit = (product: IProduct) => {
    setEditingProduct(product)
  }

  const handleCloseEdit = () => {
    setEditingProduct(null)
  }

  const handleUpdateSuccess = () => {
    setEditingProduct(null)
    router.refresh()
  }

  const handleDelete = (productId: string) => {
    setDeletingProductId(productId)
  }

  const handleCloseDelete = () => {
    setDeletingProductId(null)
  }

  const handleDeleteSuccess = () => {
    setDeletingProductId(null)
    router.refresh()
  }

  return (
    <div>
      <ProductTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {editingProduct && (
        <UpdateProduct
          product={editingProduct}
          open
          onClose={handleCloseEdit}
          onSuccess={handleUpdateSuccess}
        />
      )}

      {deletingProductId && (
        <ProductDeleteDialogue
          productId={deletingProductId}
          open
          onClose={handleCloseDelete}
          onDelete={handleDeleteSuccess}
        />
      )}
    </div>
  )
}
