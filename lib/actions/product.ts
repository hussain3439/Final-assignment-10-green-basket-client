"use server"

import type { FeaturedProduct } from "@/types/type"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export async function getFeaturedProducts(): Promise<FeaturedProduct[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/products/featured`, {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    })
    if (!res.ok) return []
    const data = await res.json()
    return Array.isArray(data?.data) ? data.data : []
  } catch {
    return []
  }
}

export async function getDiscountedProducts(): Promise<FeaturedProduct[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/products/discounted`, {
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
    })
    if (!res.ok) return []
    const data = await res.json()
    return Array.isArray(data?.data) ? data.data : []
  } catch {
    return []
  }
}
