"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react"
import { toast } from "sonner"
import {
  deleteCartItemAction,
  updateCartQuantityAction,
} from "@/lib/actions/cart"

interface CartItemType {
  _id: string
  productId: string
  productName: string
  productImage: string
  storeName: string
  price: number
  quantity: number
}

interface CartListProps {
  carts: CartItemType[]
  totalQuantity: number
  totalPrice: number
}

export default function CartList({ carts: initialCarts }: CartListProps) {
  const [carts, setCarts] = useState(initialCarts)
  const [pendingId, setPendingId] = useState<string | null>(null)

  const totalQuantity = carts.reduce((total, item) => total + item.quantity, 0)

  const totalPrice = carts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  //   quantity increese or decrees function
  const handleQuantityChange = async (cartId: string, newQuantity: number) => {
    if (newQuantity < 1) return

    setPendingId(cartId)

    try {
      const result = await updateCartQuantityAction(cartId, newQuantity)

      if (!result.success) {
        toast.error(result.message || "Failed to update quantity")
        return
      }

      setCarts((previousCarts) =>
        previousCarts.map((item) =>
          item._id === cartId ? { ...item, quantity: newQuantity } : item
        )
      )

      toast.success("Cart updated successfully")
    } catch {
      toast.error("Something went wrong")
    } finally {
      setPendingId(null)
    }
  }

  //   delete cart functionality
  const handleDelete = async (cartId: string) => {
    setPendingId(cartId)

    try {
      const result = await deleteCartItemAction(cartId)

      if (!result.success) {
        toast.error(result.message || "Failed to remove item")
        return
      }

      setCarts((previousCarts) =>
        previousCarts.filter((item) => item._id !== cartId)
      )

      toast.success("Product removed from cart")
    } catch {
      toast.error("Something went wrong")
    } finally {
      setPendingId(null)
    }
  }
  if (carts.length === 0) {
    return (
      <div className="rounded-lg border bg-white p-10 text-center">
        <ShoppingCart className="mx-auto mb-4 h-12 w-12 text-gray-400" />

        <h2 className="text-xl font-semibold">Your cart is empty</h2>

        <p className="mt-2 text-gray-500">
          You haven t added any products to your cart yet.
        </p>

        <Link
          href="/shop"
          className="mt-5 inline-block rounded-md bg-green-600 px-5 py-2 text-white hover:bg-green-700"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Cart Items */}
      <div className="space-y-4 lg:col-span-2">
        {carts.map((item) => (
          <div
            key={item._id}
            className="flex flex-col gap-4 rounded-lg border bg-white p-4 sm:flex-row sm:items-center"
          >
            <Image
              src={item.productImage}
              alt={item.productName}
              width={100}
              height={100}
              className="h-24 w-24 rounded-md object-cover"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.productName}</h3>

              <p className="mt-1 text-sm text-gray-500">
                Store: {item.storeName}
              </p>

              <p className="mt-2 font-medium text-green-600">৳{item.price}</p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={pendingId === item._id || item.quantity <= 1}
                onClick={() =>
                  handleQuantityChange(item._id, item.quantity - 1)
                }
                className="rounded-md border p-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-6 text-center font-medium">
                {item.quantity}
              </span>

              <button
                type="button"
                disabled={pendingId === item._id}
                onClick={() =>
                  handleQuantityChange(item._id, item.quantity + 1)
                }
                className="rounded-md border p-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus size={16} />
              </button>
              <button
                type="button"
                disabled={pendingId === item._id}
                onClick={() => handleDelete(item._id)}
                className="rounded-md border border-red-200 p-2 text-red-500 hover:bg-red-50 disabled:opacity-50"
                aria-label="Remove product"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="font-semibold sm:min-w-24 sm:text-right">
              ৳{item.price * item.quantity}
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="h-fit rounded-lg border bg-white p-5">
        <h2 className="text-lg font-semibold">Order Summary</h2>

        <div className="mt-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span>Total Items</span>
            <span>{totalQuantity}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>৳{totalPrice}</span>
          </div>

          <div className="border-t pt-3">
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-green-600">৳{totalPrice}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
