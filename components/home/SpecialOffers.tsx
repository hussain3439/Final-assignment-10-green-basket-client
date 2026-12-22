
"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Heart } from "lucide-react"
import { getDiscountedProducts } from "@/lib/actions/product"
import type { FeaturedProduct } from "@/types/type"

// Animation variants
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function SpecialOffers() {
  const [products, setProducts] = useState<FeaturedProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getDiscountedProducts()
        setProducts(data || [])
      } catch (error) {
        console.error("Failed to load discounted products:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <section className="py-12 px-4 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Special Offers
            </h2>
            <p className="text-sm text-muted-foreground">
              Grab the best deals on fresh groceries
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-medium text-[#350275] hover:text-[#4b1595] transition-colors"
          >
            View all offers <ArrowRight size={16} />
          </Link>
        </motion.div>

        {loading ? (
          <p className="text-center text-muted-foreground">
            Loading special offers...
          </p>
        ) : products.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No discounted products available right now.
          </p>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {products.map((product) => {
              const hasDiscount =
                product.discountedPrice != null &&
                product.discountedPrice > 0 &&
                product.discountedPrice < product.price

              const discountedPrice = product.discountedPrice ?? 0

              const discountPercent = hasDiscount
                ? Math.round(
                    ((product.price - discountedPrice) / product.price) * 100
                  )
                : 0

              const savings = hasDiscount
                ? product.price - discountedPrice
                : 0

              return (
                <motion.div
                  key={product._id}
                  variants={item}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <article className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#350275]/30 hover:shadow-lg relative">
                    {/* Product Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                      <Image
                        src={product.productImage}
                        alt={product.productName}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#350275] px-2.5 py-1 text-[10px] font-semibold text-white uppercase tracking-tight">
                        {discountPercent}% Off
                      </span>

                      <button
                        type="button"
                        aria-label="Add to favorites"
                        className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white text-[#350275] shadow-md transition-all hover:scale-110 hover:bg-[#350275] hover:text-white"
                      >
                        <Heart size={16} />
                      </button>
                    </div>

                    {/* Product Information */}
                    <div className="space-y-2 p-3">
                      <p className="truncate text-[10px] font-bold uppercase tracking-wide text-[#350275]">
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
                            ৳{product.price.toLocaleString()}
                          </span>
                        )}

                        <span className="text-base font-bold text-[#350275]">
                          ৳{hasDiscount
                            ? discountedPrice.toLocaleString()
                            : product.price.toLocaleString()}
                        </span>

                        {hasDiscount && (
                          <span className="text-xs font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded-md">
                            Save ৳{savings.toLocaleString()}
                          </span>
                        )}
                      </div>

                      {/* Stock */}
                      <p
                        className={`text-[11px] font-medium ${
                          product.stockQuantity === 0
                            ? "text-red-500"
                            : "text-green-600"
                        }`}
                      >
                        {product.stockQuantity === 0
                          ? "Out of Stock"
                          : `In Stock (${product.stockQuantity})`}
                      </p>

                      {/* Shop Now */}
                      <Link
                        href={`/products/${product._id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#350275] px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#4b1595] active:scale-95"
                      >
                        Shop Now <ArrowRight size={13} />
                      </Link>
                    </div>
                  </article>
                </motion.div>
              )
            })}
          </motion.div>
        )}
      </div>
    </section>
  )
}
