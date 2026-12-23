"use server"

import { authFetch, protectMutation } from "../core/server"
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const addToCartAction = async (productId: string) => {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/carts`, "POST", {
      productId,
      quantity: 1,
    })

    // Step 2: Response Error Check
    if (!res.ok) {
      return {
        success: false,
        message: "Failed to add product to cart",
      }
    }
    const result = await res.json()
    return result
    
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}

// Get cart item count for the logged-in user
export const getCartCountAction = async (): Promise<number> => {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/carts`, "GET")

    if (!res.ok) {
      return 0
    }

    const result = await res.json()

    return result?.data?.totalQuantity ?? 0
  } catch (error) {
    console.error("getCartCountAction error:", error)
    return 0
  }
}



export const getMyCartAction = async () => {
  try {
    const res = await authFetch(`${API_URL}/api/v1/carts`)

    const result = await res.json()

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Failed to load cart",
        data: null,
      }
    }

    return {
      success: true,
      message: result.message,
      data: result.data,
    }
  } catch {
    return {
      success: false,
      message: "Something went wrong",
      data: null,
    }
  }
}

export const updateCartQuantityAction = async (cartId: string, quantity: number) => {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/carts/${cartId}`,"PATCH",{ quantity })

    const result = await res.json()

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Failed to update quantity",
      }
    }

    return {
      success: true,
      message: result.message,
      data: result.data,
    }
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}

export const deleteCartItemAction = async (cartId: string) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/carts/${cartId}`,
      "DELETE"
    )

    const result = await res.json()

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Failed to delete cart item",
      }
    }

    return result
  } catch {
    return {
      success: false,
      message: "Something went wrong",
    }
  }
}