"use client"

import { useState, useTransition } from "react"
import { ShoppingCart, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { addToCartAction } from "@/lib/actions/cart"
import { cn } from "@/lib/utils"

interface AddToCartButtonProps {
  productId: string
  disabled?: boolean
  className?: string // extra style from the parent
}

export default function AddToCartButton({
  productId,
  disabled = false,
  className,
}: AddToCartButtonProps) {
  const [isPending, startTransition] = useTransition()
  const [loading, setLoading] = useState(false)

  const handleAddToCart = () => {
    setLoading(true)

    startTransition(async () => {
      try {
        const result = await addToCartAction(productId)

        if (result.success) {
          toast.success(result.message)
          window.dispatchEvent(new Event("cart-updated"))
        } else {
          toast.error(result.message)
        }
      } catch {
        toast.error("Something went wrong")
      } finally {
        setLoading(false)
      }
    })
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={disabled || loading || isPending}
      className={cn(
        "flex w-full items-center justify-center gap-2 rounded-lg border border-[#350275] px-3 py-2 text-xs font-semibold text-[#350275] transition-colors hover:bg-[#350275] hover:text-white disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {loading || isPending ? (
        <Loader2 size={15} className="animate-spin" />
      ) : (
        <ShoppingCart size={15} />
      )}

      {loading || isPending ? "Adding..." : "Add to Cart"}
    </button>
  )
}