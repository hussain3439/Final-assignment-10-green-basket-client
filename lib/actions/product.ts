"use server"

import type { GetAllProductsResponse, IProduct } from "@/types/type"
import { protectMutation } from "@/lib/core/server"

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

// single product by id
export async function getSingleProduct(id: string): Promise<IProduct | null> {
  try {
    const res = await fetch(`${API_URL}/api/v1/products/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch {
    return null;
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

// create product (manager only)
export async function createProductAction(formData: {
  storeName: string;
  productName: string;
  description: string;
  productImage: string;
  category: string;
  price: number;
  unit: string;
  discountedPrice?: number | null;
  stockQuantity: number;
}) {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/products`, "POST", formData)

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to create product",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Product created successfully",
      data: result.data,
    }
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}

// get all products belonging to the authenticated manager's store
export async function getMyProductsAction(): Promise<{ products: IProduct[]; error?: string }> {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/products/me`, "GET")

    if (!res.ok) {
      const errorData = await res.json()
      return {
        products: [],
        error: errorData.message || "Failed to fetch products",
      }
    }

    const result = await res.json()
    return {
      products: Array.isArray(result?.data) ? result.data : [],
    }
  } catch {
    return {
      products: [],
      error: "Something went wrong",
    }
  }
}

// update an existing product (manager only)
export async function updateProductAction(
  productId: string,
  formData: {
    storeName?: string;
    productName?: string;
    description?: string;
    productImage?: string;
    category?: string;
    price?: number;
    unit?: string;
    discountedPrice?: number | null;
    stockQuantity?: number;
  }
) {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/products/${productId}`, "PATCH", formData)

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to update product",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Product updated successfully",
      data: result.data,
    }
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}

// delete a product (manager only)
export async function deleteProductAction(productId: string) {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/products/${productId}`, "DELETE")

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to delete product",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Product deleted successfully",
    }
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}
