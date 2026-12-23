"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart} from "lucide-react"
import { toast } from "sonner"
import type { IProduct } from "@/types/type"
import AddToCartButton from "../cart/AddToCartButton"

export default function ProductCard({ product }: { product: IProduct }) {
  const isOutOfStock = product.stockQuantity === 0

  const hasDiscount =
    product.discountedPrice != null &&
    product.discountedPrice > 0 &&
    product.discountedPrice < product.price

  const handleFavorite = () => {
    toast.success(`${product.productName} added to favorites`)
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#350275]/30 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={product.productImage}
          alt={product.productName}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {hasDiscount && (
          <span className="absolute top-2 left-2 rounded-full bg-[#350275] px-2 py-1 text-[10px] font-semibold text-white">
            Discount
          </span>
        )}

        {/* Favorite Button */}
        <button
          type="button"
          onClick={handleFavorite}
          aria-label="Add to favorites"
          className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-white text-[#350275] shadow-md transition-all hover:scale-110 hover:bg-[#350275] hover:text-white"
        >
          <Heart size={16} />
        </button>

        {isOutOfStock && (
          <span className="absolute bottom-2 left-2 rounded-md bg-red-500 px-2 py-1 text-[10px] font-semibold text-white">
            Out of Stock
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="space-y-2 p-3">
        <p className="truncate text-[10px] font-bold tracking-wide text-[#350275] uppercase">
          {product.storeName}
        </p>

        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-900 transition-colors group-hover:text-[#350275]">
          {product.productName}
        </h3>

        <p className="truncate text-xs text-gray-500">
          {product.category} · {product.unit}
        </p>

        {/* Price */}
        <div className="flex flex-wrap items-center gap-2">
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              ৳{product.price}
            </span>
          )}

          <span className="text-base font-bold text-[#350275]">
            ৳{hasDiscount ? product.discountedPrice : product.price}
          </span>
        </div>

        {/* Stock */}
        <p
          className={`text-[11px] font-medium ${
            isOutOfStock ? "text-red-500" : "text-green-600"
          }`}
        >
          {isOutOfStock
            ? "Out of Stock"
            : `In Stock (${product.stockQuantity})`}
        </p>

        {/* View Details */}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/shop/${product._id}`}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#350275] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4b1595]"
          >
            Shop Now
          </Link>

          <AddToCartButton productId={product._id} disabled={isOutOfStock} />
        </div>
      </div>
    </article>
  )
}
