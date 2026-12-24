"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { updateProductAction } from "@/lib/actions/product"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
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
const CATEGORIES = ["Fruits", "Vegetables", "Dairy", "Drinks", "Snacks", "Meat", "Bakery", "Seafood"]

// separate function: reads the form and sends the data to the backend
async function updateProduct(productId: string, form: HTMLFormElement) {
  const data = Object.fromEntries(new FormData(form).entries())

  return updateProductAction(productId, {
    storeName: String(data.storeName),
    productName: String(data.productName),
    description: String(data.description),
    productImage: String(data.productImage),
    category: String(data.category),
    unit: String(data.unit),
    price: Number(data.price),
    stockQuantity: Number(data.stockQuantity),
    discountedPrice: data.discountedPrice ? Number(data.discountedPrice) : null,
  })
}

interface Props {
  product: IProduct
  open: boolean
  setOpen: (open: boolean) => void
}

export default function UpdateProduct({ product, open, setOpen }: Props) {
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget

    setSubmitting(true)
    const result = await updateProduct(product._id, form)
    setSubmitting(false)

    if (result.success) {
      toast.success(result.message)
      setOpen(false)
      router.refresh()
    } else {
      toast.error(result.message)
    }
  }

  // text and number inputs
  const inputs = [
    { name: "storeName", label: "Store Name", type: "text", value: product.storeName },
    { name: "productName", label: "Product Name", type: "text", value: product.productName },
    { name: "description", label: "Description", type: "text", value: product.description },
    { name: "productImage", label: "Image URL", type: "url", value: product.productImage },
    { name: "price", label: "Price ($)", type: "number", value: product.price },
    { name: "discountedPrice", label: "Discounted Price ($)", type: "number", value: product.discountedPrice ?? "" },
    { name: "stockQuantity", label: "Stock Quantity", type: "number", value: product.stockQuantity },
  ]

  // dropdown inputs
  const selects = [
    { name: "category", label: "Category", options: CATEGORIES, value: product.category },
    { name: "unit", label: "Unit", options: UNITS, value: product.unit },
  ]

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          {inputs.map((input) => (
            <div key={input.name} className="space-y-2">
              <Label htmlFor={input.name}>{input.label}</Label>
              <Input
                id={input.name}
                name={input.name}
                type={input.type}
                step={input.type === "number" ? "any" : undefined}
                defaultValue={input.value}
                required={input.name !== "discountedPrice"}
              />
            </div>
          ))}

          {selects.map((select) => (
            <div key={select.name} className="space-y-2">
              <Label>{select.label}</Label>
              <Select name={select.name} defaultValue={select.value}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {select.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}

          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="bg-green-600 text-white hover:bg-green-700">
              {submitting ? "Updating..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}