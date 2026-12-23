"use client"

import { useState, useRef } from "react"
import { updateProductAction } from "@/lib/actions/product"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { IProduct } from "@/types/type"

const UNITS = ["kg", "gram", "liter", "ml", "piece", "pack", "dozen"]
const CATEGORIES = [
  "Fruits",
  "Vegetables",
  "Dairy",
  "Drinks",
  "Snacks",
  "Meat",
  "Bakery",
  "Seafood",
]

interface UpdateProductProps {
  product: IProduct
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function UpdateProduct({
  product,
  open,
  onClose,
  onSuccess,
}: UpdateProductProps) {
  const [submitting, setSubmitting] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    try {
      // Collect form data using FormData and Object.entries
      const formData = new FormData(e.currentTarget as HTMLFormElement)
      const formEntries = Object.entries(formData)

      const updateData: Record<string, unknown> = {}

      for (const [key, value] of formEntries) {
        updateData[key] = value
      }

      // Convert numeric fields
      if (updateData.price) {
        updateData.price = parseFloat(String(updateData.price))
      }
      if (updateData.stockQuantity) {
        updateData.stockQuantity = parseInt(String(updateData.stockQuantity))
      }
      if (updateData.discountedPrice) {
        updateData.discountedPrice = parseFloat(
          String(updateData.discountedPrice),
        )
      } else {
        updateData.discountedPrice = null
      }

      const result = await updateProductAction(
        product._id,
        updateData as {
          storeName?: string
          productName?: string
          description?: string
          category?: string
          price?: number
          unit?: string
          discountedPrice?: number | null
          stockQuantity?: number
          productImage?: string
        },
      )

      if (result.success) {
        toast.success(result.message)
        onSuccess()
      } else {
        toast.error(result.message)
      }
    } catch {
      toast.error("Failed to update product")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Store Name</Label>
              <Input
                name="storeName"
                defaultValue={product.storeName}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Product Name</Label>
              <Input
                name="productName"
                defaultValue={product.productName}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Input
              name="description"
              defaultValue={product.description}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Product Image URL</Label>
            <Input
              name="productImage"
              defaultValue={product.productImage}
              placeholder="https://..."
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select name="category" defaultValue={product.category}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Unit</Label>
              <Select name="unit" defaultValue={product.unit}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  {UNITS.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Price ($)</Label>
              <Input
                name="price"
                type="number"
                step="any"
                defaultValue={String(product.price)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Discounted Price ($)</Label>
              <Input
                name="discountedPrice"
                type="number"
                step="any"
                defaultValue={
                  product.discountedPrice != null
                    ? String(product.discountedPrice)
                    : ""
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Stock Quantity</Label>
              <Input
                name="stockQuantity"
                type="number"
                defaultValue={String(product.stockQuantity)}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-green-600 text-white hover:bg-green-700"
            >
              {submitting ? "Updating..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
