"use client"

import { useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { ImagePlus, Loader2, Package, Tag, ImageIcon } from "lucide-react"

import { createProductAction } from "@/lib/actions/product"
import { uploadImageToImgbb } from "@/lib/core/imgbb"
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

const inputClass = "h-11"

export default function AddProductPage() {
  const [imageUrl, setImageUrl] = useState("")
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    try {
      const url = await uploadImageToImgbb(file)
      setImageUrl(url)
      toast.success("Image uploaded successfully")
    } catch {
      toast.error("Image upload failed")
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // collect every input that has a "name" into one object
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())

    if (!imageUrl) {
      toast.error("Please upload a product image")
      return
    }

    setSubmitting(true)

    try {
      const result = await createProductAction({
        storeName: String(data.storeName),
        productName: String(data.productName),
        description: String(data.description),
        productImage: imageUrl,
        category: String(data.category ?? ""),
        price: parseFloat(String(data.price)),
        unit: String(data.unit ?? "piece"),
        discountedPrice: data.discountedPrice
          ? parseFloat(String(data.discountedPrice))
          : null,
        stockQuantity: parseInt(String(data.stockQuantity)),
      })

      if (result.success) {
        toast.success(result.message)
        setImageUrl("")
      
      } else {
        toast.error(result.message)
      }
    } catch {
      toast.error("Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-green-50 px-4 py-8 dark:bg-background sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/dashboard/manager" className="hover:text-green-600">
            Manager
          </Link>
          <span>/</span>
          <Link href="/dashboard/manager/products" className="hover:text-green-600">
            Products
          </Link>
          <span>/</span>
          <span className="text-foreground">Add Product</span>
        </nav>

        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Add New Product</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill in the details to add a product to your store
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product details */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="size-5 text-green-600" />
                Product details
              </CardTitle>
              <CardDescription>Basic information customers will see</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input id="storeName" name="storeName" className={inputClass} placeholder="e.g. Green Basket Store" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="productName">Product Name</Label>
                  <Input id="productName" name="productName" className={inputClass} placeholder="e.g. Fresh Apples" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" name="description" className={inputClass} placeholder="Describe your product" required />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select name="category">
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
                  <Select name="unit" defaultValue="piece">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {UNITS.map((unit) => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Price and stock */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Tag className="size-5 text-green-600" />
                Price and stock
              </CardTitle>
              <CardDescription>Discounted price is optional</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input id="price" name="price" type="number" step="any" className={inputClass} placeholder="0.00" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="discountedPrice">Discounted Price ($)</Label>
                <Input id="discountedPrice" name="discountedPrice" type="number" step="any" className={inputClass} placeholder="0.00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stockQuantity">Stock Quantity</Label>
                <Input id="stockQuantity" name="stockQuantity" type="number" className={inputClass} placeholder="0" required />
              </div>
            </CardContent>
          </Card>

          {/* Image */}
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="size-5 text-green-600" />
                Product image
              </CardTitle>
            </CardHeader>
            <CardContent>
              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-green-300 p-6 text-center transition-colors hover:border-green-600 focus-within:border-green-600">
                {uploading ? (
                  <Loader2 className="size-8 animate-spin text-green-600" />
                ) : imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={imageUrl} alt="Product preview" className="max-h-44 rounded-lg object-contain" />
                ) : (
                  <ImagePlus className="size-8 text-green-600" />
                )}

                <span className="text-sm text-muted-foreground">
                  {uploading ? "Uploading..." : imageUrl ? "Click to change image" : "Click to choose an image"}
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="sr-only"
                />
              </label>
            </CardContent>
          </Card>

          <Button
            type="submit"
            disabled={submitting || uploading}
            className="h-12 w-full rounded-xl bg-green-600 text-base text-white hover:bg-green-700"
          >
            {submitting && <Loader2 className="mr-2 size-4 animate-spin" />}
            {submitting ? "Adding Product..." : "Add Product"}
          </Button>
        </form>
      </div>
    </div>
  )
}