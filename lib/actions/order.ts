
"use server"

import { protectMutation } from "../core/server"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

// Customer-এর order তৈরি করার action
export const createOrderAction = async (orderData: {customerName: string, contactNumber: string, deliveryAddress: string}) => {
  try {
    // Backend-এর Order API-তে information পাঠাচ্ছি
    const res = await protectMutation(`${API_URL}/api/v1/orders`,"POST",orderData)

    const result = await res.json()

    // API response error check করছি
    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Failed to create order",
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
