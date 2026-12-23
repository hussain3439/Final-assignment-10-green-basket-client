"use server"

import { protectMutation } from "../core/server"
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
