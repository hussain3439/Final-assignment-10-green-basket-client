import { redirect } from "next/navigation"
import { notFound } from "next/navigation"
import Image from "next/image"
import { getSession } from "@/lib/core/server"
import { getSingleProduct } from "@/lib/actions/product"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

import Link from "next/link"
import AddToCartButton from "@/components/cart/AddToCartButton"

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productId: string }>
}) {
  const { productId } = await params

  // Auth gate: redirect to login if not authenticated
  const session = await getSession()
  if (!session || !session.session) {
    redirect(`/auth/signin?redirectTo=/shop/${productId}`)
  }

  // Fetch product data
  const product = await getSingleProduct(productId)
  if (!product) {
    notFound()
  }

  const hasDiscount =
    typeof product.discountedPrice === "number" &&
    product.discountedPrice > 0 &&
    product.discountedPrice < product.price

  const sellingPrice: number =
    hasDiscount && product.discountedPrice != null
      ? product.discountedPrice
      : product.price
  const inStock = product.stockQuantity > 0

  return (
    <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-green-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-green-600">
          Shop
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.productName}</span>
      </nav>

      <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-12">
        {/* Product Image */}
        <div className="lg:col-span-5">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-square bg-muted flex items-center justify-center overflow-hidden">
                <Image
                  src={product.productImage}
                  alt={product.productName}
                  width={500}
                  height={500}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {product.storeName}
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold">
                  {product.productName}
                </CardTitle>
                <CardDescription className="mt-2 text-sm text-muted-foreground">
                  Unit: {product.unit}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground">{product.description}</p>
              </CardContent>
              <CardFooter className="pt-6 border-t">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Store</span>
                    <span className="font-medium">{product.storeName}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Stock Status</span>
                    <span className={`font-medium ${inStock ? "text-green-600" : "text-destructive"}`}>
                      {inStock ? `In Stock (${product.stockQuantity} available)` : "Out of Stock"}
                    </span>
                  </div>
                </div>
              </CardFooter>
            </Card>
          </div>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Pricing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-green-600">
                  ${sellingPrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product.price.toFixed(2)}
                  </span>
                )}
                {hasDiscount && (
                  <Badge variant="outline" className="text-green-600 border-green-200/50 bg-green-50">
                    Save {((product.price - sellingPrice) / product.price * 100).toFixed(0)}%
                  </Badge>
                )}
              </div>
              {!hasDiscount && (
                <p className="text-sm text-muted-foreground">
                  No discount available on this product.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Add to Cart Action */}
          <Card>
            <CardContent className="p-6">
              {!inStock ? (
                <Button variant="destructive" disabled className="w-full">
                  Out of Stock
                </Button>
              ) : (
                <AddToCartButton productId={product._id!.toString()} />
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
