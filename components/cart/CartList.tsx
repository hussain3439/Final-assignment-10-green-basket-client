"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Minus, Plus, ShoppingCart, X } from "lucide-react"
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

// same column sizes for the heading and every row (tablet and up)
const COLUMNS =
  "md:grid md:grid-cols-[2fr_1fr_1.3fr_1fr_auto] md:items-center md:gap-4"

const roundButton =
  "flex size-9 items-center justify-center rounded-full border transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"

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
      <div className="rounded-3xl border bg-white p-10 text-center">
        <ShoppingCart className="mx-auto mb-4 size-12 text-gray-400" />
        <h2 className="text-xl font-semibold text-gray-900">
          Your cart is empty
        </h2>
        <p className="mt-2 text-gray-500">
          You haven’t added any products to your cart yet.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-block rounded-full bg-green-600 px-6 py-2 text-white hover:bg-green-700"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-10 text-gray-900 lg:grid-cols-[1fr_320px] xl:gap-16">
      {/* Left side: cart items */}
      <div>
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-xl font-bold sm:text-2xl">Your Shopping Cart</h1>
          <span className="text-lg font-bold">
            {carts.length} {carts.length === 1 ? "Item" : "Items"}
          </span>
        </div>

        <div className={`hidden border-b pb-4 font-medium ${COLUMNS}`}>
          <span>Items</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
          <span className="w-8" />
        </div>

        {carts.map((item) => (
          <div
            key={item._id}
            className={`flex flex-wrap items-center justify-between gap-3 border-b py-5 ${COLUMNS}`}
          >
            <div className="flex w-full items-center gap-4 md:w-auto">
              <Image
                src={item.productImage}
                alt={item.productName}
                width={64}
                height={64}
                className="size-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="font-medium">{item.productName}</h3>
                <p className="text-xs text-gray-500">{item.storeName}</p>
              </div>
            </div>

            <span className="text-sm">৳{item.price}</span>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={pendingId === item._id || item.quantity <= 1}
                onClick={() =>
                  handleQuantityChange(item._id, item.quantity - 1)
                }
                className={roundButton}
              >
                <Minus size={16} />
              </button>
              <span className="min-w-6 text-center text-sm font-medium">
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={pendingId === item._id}
                onClick={() =>
                  handleQuantityChange(item._id, item.quantity + 1)
                }
                className={roundButton}
              >
                <Plus size={16} />
              </button>
            </div>

            <span className="text-sm font-medium">
              ৳{item.price * item.quantity}
            </span>

            <button
              type="button"
              aria-label="Remove product"
              disabled={pendingId === item._id}
              onClick={() => handleDelete(item._id)}
              className="flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
            >
              <X size={18} />
            </button>
          </div>
        ))}

        <Link
          href="/shop"
          className="mt-10 inline-flex items-center gap-3 hover:text-green-600"
        >
          <ArrowRight size={18} /> Back to shop
        </Link>
      </div>

      {/* Right side: order summary */}
      <aside className="h-fit rounded-3xl bg-neutral-900 p-7 text-white">
        <h2 className="border-b border-white/20 pb-4 text-xl font-semibold">
          Order Summary
        </h2>

        <div className="space-y-4 py-5 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-300">Total Quantity</span>
            <span>{totalQuantity}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-300">Subtotal</span>
            <span>৳{totalPrice}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-300">Shipping Cost</span>
            <span>৳0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-300">Discount</span>
            <span className="text-orange-400">-৳0</span>
          </div>
        </div>

        {/* Promo code: design only for now */}
        <label htmlFor="promo" className="text-sm">
          Promo Code
        </label>
        <div className="mt-2 flex gap-3">
          <input
            id="promo"
            placeholder="Enter your code"
            className="min-w-0 flex-1 rounded-md bg-neutral-700 px-3 py-2 text-xs text-white placeholder:text-neutral-400"
          />
          <button
            type="button"
            className="rounded-md bg-orange-500 px-4 py-2 text-xs font-medium hover:bg-orange-600"
          >
            Apply
          </button>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-white/20 pt-4">
          <span className="text-sm">Total Cost</span>
          <span className="text-xl font-semibold">৳{totalPrice}</span>
        </div>

        {/* Static checkout button */}
        <Link
          href="/payment"
          className="mt-8 block w-full rounded-full bg-yellow-200 py-2.5 text-center font-medium text-neutral-900 hover:bg-yellow-300"
        >
          Payment
        </Link>
      </aside>
    </div>
  )
}
