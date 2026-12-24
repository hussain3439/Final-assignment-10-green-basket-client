
"use server"

import { protectMutation } from "../core/server"

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const createCheckoutSessionAction = async (
  orderId: string
) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/payments/create-checkout-session`,
      "POST",
      { orderId }
    )

    const result = await res.json()

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Failed to create checkout session",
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




export const verifyCheckoutSessionAction = async (
  sessionId: string
) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/payments/verify-checkout-session`,
      "POST",
      { sessionId }
    )

    const result = await res.json()

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Payment verification failed",
      }
    }

    return result
  } catch (error) {
    console.error("Payment Verification Error:", error)

    return {
      success: false,
      message: "Something went wrong",
    }
  }
}
