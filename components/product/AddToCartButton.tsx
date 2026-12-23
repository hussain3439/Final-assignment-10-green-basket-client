"use client"

import { useState } from "react"
import { addToCartAction } from "@/lib/actions/cart"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { ShoppingCart } from "lucide-react"

interface AddToCartButtonProps {
  productId: string
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false)

  const handleAddToCart = async () => {
    setLoading(true)
    try {
      const result = await addToCartAction(productId)

      if (result.success) {
        toast.success(result.message || "Product added to cart")
      } else {
        toast.error(result.message || "Failed to add product to cart")
      }
    } catch {
      toast.error("Something went wrong while adding to cart")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      onClick={handleAddToCart}
      disabled={loading}
      className="w-full bg-green-600 text-white hover:bg-green-700 disabled:opacity-70 flex items-center justify-center gap-2"
    >
      {loading ? (
        <>
          <ShoppingCart className="size-4" animate="spin" />
          Adding...
        </>
      ) : (
        <>
          <ShoppingCart className="size-4" />
          Add to Cart
        </>
      )}
    </Button>
  )
}
