"use server"

import { protectMutation } from "../core/server"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

// Order তৈরি করা
export const createOrderAction = async (orderData: {
  customerName: string
  contactNumber: string
  deliveryAddress: string
}) => {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/orders`, "POST", orderData)
    return await res.json()
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}

// নিজের order গুলো নেওয়া
export const getMyOrdersAction = async () => {
  try {
    const res = await protectMutation(`${API_URL}/api/v1/orders/my-orders`, "GET")

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to load orders",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Orders loaded",
      data: result.data,
    }
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}

// Order ক্যানসেল করা
export const cancelOrderAction = async (orderId: string) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/orders/${orderId}/cancel`,
      "PATCH"
    )

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to cancel order",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Order cancelled",
      data: result.data,
    }
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}

// Store Manager-এর দোকানের order গুলো নেওয়া
export const getStoreOrdersAction = async () => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/orders/store-orders`,
      "GET"
    )

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to load store orders",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Store orders loaded",
      data: result.data,
    }
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}

// Store Manager order status update করা
export const updateOrderStatusAction = async (
  orderId: string,
  status: string
) => {
  try {
    const res = await protectMutation(
      `${API_URL}/api/v1/orders/${orderId}/status`,
      "PATCH",
      { status }
    )

    if (!res.ok) {
      const errorData = await res.json()
      return {
        success: false,
        message: errorData.message || "Failed to update order status",
      }
    }

    const result = await res.json()
    return {
      success: true,
      message: result.message || "Order status updated",
      data: result.data,
    }
  } catch {
    return { success: false, message: "Something went wrong" }
  }
}