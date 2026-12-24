import { redirect, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { CircleCheck } from "lucide-react"

import { getSession } from "@/lib/core/server"
import { getSingleProduct } from "@/lib/actions/product"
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
  const discountPercent = (((product.price - sellingPrice) / product.price) * 100).toFixed(0)

  return (
    <div className="min-h-screen bg-white px-4 py-6 text-gray-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-emerald-700">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-emerald-700">Shop</Link>
          <span>/</span>
          <span className="text-gray-900">{product.productName}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Product image */}
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100">
            {hasDiscount && (
              <span className="absolute top-0 left-0 z-10 rounded-br-lg bg-rose-900 px-4 py-1.5 text-xs font-semibold text-white">
                {discountPercent}% OFF
              </span>
            )}
            <Image
  src={product.productImage}
  alt={product.productName}
  fill
  sizes="(max-width: 1024px) 100vw, 550px"
  className="object-cover"
/>
          </div>

          {/* Product details */}
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm text-gray-500">{product.storeName}</p>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {product.productName}
              </h1>
              <p className="text-xs font-medium text-gray-500">Category: {product.category}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-emerald-900">${sellingPrice.toFixed(2)}</span>
              {hasDiscount && (
                <span className="text-sm text-gray-400 line-through">${product.price.toFixed(2)}</span>
              )}
            </div>

            <p className="text-sm leading-relaxed text-gray-700">{product.description}</p>

            <p className={`text-sm font-medium ${inStock ? "text-emerald-700" : "text-red-600"}`}>
              {inStock ? `In Stock (${product.stockQuantity} available)` : "Out of Stock"}
            </p>

            <div className="space-y-2">
              <p className="text-sm text-gray-500">Unit</p>
              <span className="inline-block rounded-full bg-emerald-900 px-6 py-1.5 text-sm text-white">
                {product.unit}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <AddToCartButton
                productId={product._id!.toString()}
                disabled={!inStock}
                className="rounded-full border-emerald-900 bg-emerald-900 py-3 text-sm text-white hover:bg-emerald-800 hover:text-white"
              />
              {/* Static button for now */}
              <button
                type="button"
                className="rounded-full bg-amber-300 py-3 text-sm font-semibold hover:bg-amber-400"
              >
                Buy Now
              </button>
            </div>

            <ul className="space-y-2 text-sm text-gray-600">
              {["Fresh products", "Safe and hygienic handling", "Easy return policy"].map((text) => (
                <li key={text} className="flex items-center gap-2">
                  <CircleCheck className="size-4" /> {text}
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <p className="text-sm font-semibold">Secure checkout with</p>
              <div className="flex flex-wrap gap-2">
                {["G Pay", "Mastercard", "Apple Pay", "Amex", "VISA"].map((name) => (
                  <span key={name} className="rounded-md bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}