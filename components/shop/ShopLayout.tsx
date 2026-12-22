"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FilterSidebar } from "@/components/shop/FilterSidebar"
import { ShopToolbar } from "@/components/shop/ShopToolbar"
import { EmptyState } from "@/components/shop/EmptyState"

import { IProduct } from "@/types/type"
import ProductCard from "../home/ProductCard"
import { Badge } from "lucide-react"

interface ShopLayoutProps {
  products: IProduct[]
}

export default function ShopLayout({ products }: ShopLayoutProps) {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 w-full rounded-3xl bg-gradient-to-br from-green-100 via-orange-50 to-rose-100 px-6 py-16">
        <div className="mx-auto max-w-4xl space-y-5 text-center">
          <h1 className="text-4xl font-bold text-gray-900 md:text-6xl">
            Fresh &amp; Organic{" "}
            <span className="text-green-600">Groceries</span>
          </h1>

          <p className="text-lg text-gray-600 md:text-xl">
            Discover 12+ premium products from local farms
          </p>

          <Badge className="rounded-full border border-green-200 bg-green-100 text-green-700">
            100% Organic &amp; Free Delivery over $50
          </Badge>
        </div>
      </section>

      <div className="space-y-8">
        {/* Desktop: two-column layout (sidebar left, toolbar + grid right) */}
        <div className="hidden gap-8 lg:flex">
          {/* Sidebar - sticky, animates width with framer-motion */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: showFilters ? 280 : 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="flex-shrink-0"
            style={{ minWidth: 0 }}
          >
            <div className="sticky top-24 self-start">
              <FilterSidebar />
            </div>
          </motion.div>

          <main className="min-w-0 flex-1 space-y-6">
            <ShopToolbar
              total={products.length}
              showFilters={showFilters}
              onToggleFilters={() => setShowFilters(!showFilters)}
            />
            {products.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>

        
{/* Mobile: Sidebar smoothly opens above products */}
<div className="space-y-6 lg:hidden">
  <ShopToolbar
    total={products.length}
    showFilters={showFilters}
    onToggleFilters={() => setShowFilters(!showFilters)}
  />

  <AnimatePresence initial={false}>
    {showFilters && (
      <motion.div
        key="mobile-filter"
        initial={{ opacity: 0, height: 0, y: -10 }}
        animate={{ opacity: 1, height: "auto", y: 0 }}
        exit={{ opacity: 0, height: 0, y: -10 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <FilterSidebar />
      </motion.div>
    )}
  </AnimatePresence>

  {products.length === 0 ? (
    <EmptyState />
  ) : (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )}
</div>

      </div>
    </div>
  )
}
