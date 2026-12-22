"use server"

import type { GetAllProductsResponse, IProduct } from "@/types/type"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"


// fetch all products
export async function getAllProducts(query = ''): Promise<GetAllProductsResponse> {
  // console.log("Fetching:", `${API_URL}/api/v1/products?${query}`)

  const res = await fetch(`${API_URL}/api/v1/products?${query}`, {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.statusText}`)
  }

  const json = await res.json()

  // backend sends { data: [...] }, so we return json.data
  return {
    products: Array.isArray(json?.data) ? json.data : [],
    pagination: json.pagination,
  }
}


// fetured products api:
export async function getFeaturedProducts(): Promise<IProduct[]> {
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

// discount price api
export async function getDiscountedProducts(): Promise<IProduct[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/products/discounted`, {
      cache: "no-store",
    })
    if (!res.ok) return []
    const data = await res.json()
    return Array.isArray(data?.data) ? data.data : []
  } catch {
    return []
  }
}
