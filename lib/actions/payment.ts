"use server"

import { protectMutation } from "../core/server"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

// Payment page-এর link আনা
export const createCheckoutSessionAction = async (orderId: string) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/payments/create-checkout-session`,
      "POST",
      { orderId }
    )
    return await res.json()
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}

// Payment হয়েছে কিনা যাচাই করা
export const verifyCheckoutSessionAction = async (sessionId: string) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/payments/verify-checkout-session`,
      "POST",
      { sessionId }
    )
    return await res.json()
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}