
"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { getFeaturedProducts } from "@/lib/actions/product"
import ProductCard from "./ProductCard"
import type { FeaturedProduct } from "@/types/type"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<FeaturedProduct[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getFeaturedProducts()
        setProducts(data || [])
      } catch (error) {
        console.error("Failed to load featured products:", error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between gap-4 text-center md:flex-row md:text-left"
        >
          <div>
            <h2 className="text-2xl font-bold">Featured Products</h2>
            <p className="text-sm text-muted-foreground">
              Fresh groceries for your daily needs
            </p>
          </div>
        </motion.div>

        {loading ? (
          <p className="text-center text-muted-foreground">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No products available.
          </p>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {products.map((product) => (
              <motion.div
                key={product._id}
                variants={item}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.97 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
