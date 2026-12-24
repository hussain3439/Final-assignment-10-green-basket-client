"use client"

import { useState } from "react"
import { toast } from "sonner"
import { createOrderAction } from "@/lib/actions/order"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, MapPin, Phone, User } from "lucide-react"
import { createCheckoutSessionAction } from "@/lib/actions/payment"

interface IOrder {
  _id: string
  customerName: string
  contactNumber: string
  deliveryAddress: string
  totalQuantity: number
  totalPrice: number
  paymentStatus: string
  products: {
    productId: string
    productName: string
    productImage: string
    storeName: string
    price: number
    quantity: number
  }[]
}

export default function CheckoutForm() {
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState<IOrder | null>(null)
  const [paymentLoading, setPaymentLoading] = useState(false)

  // Form submit হলে Order তৈরি হবে
  const handlePayment = async (formData: FormData) => {
    setLoading(true)

    try {
      const result = await createOrderAction({
        customerName: formData.get("customerName") as string,
        contactNumber: formData.get("contactNumber") as string,
        deliveryAddress: formData.get("deliveryAddress") as string,
      })

      if (!result.success) {
        toast.error(result.message || "Failed to create order")
        return
      }

      // Order তৈরি হলে তার তথ্য state-এ রাখছি
      setOrder(result.data)

      toast.success("Order created successfully")
    } catch {
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  // Stripe Payment শুরু করছি
  const handlePayNow = async () => {
    if (!order) return

    setPaymentLoading(true)

    try {
      const result = await createCheckoutSessionAction(order._id)

      if (!result.success) {
        toast.error(result.message || "Payment failed")
        return
      }

      // Stripe Checkout URL-এ redirect করছি
      if (result.data?.url) {
        window.location.href = result.data.url
      } else {
        toast.error("Stripe checkout URL not found")
      }
    } catch {
      toast.error("Something went wrong")
    } finally {
      setPaymentLoading(false)
    }
  }

  return (
    <>
      {/* Delivery Information Form */}
      <form action={handlePayment} className="space-y-4">
        <div>
          <label>Customer Name</label>
          <input
            type="text"
            name="customerName"
            placeholder="Customer Name"
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label>Contact Number</label>
          <input
            type="tel"
            name="contactNumber"
            placeholder="Contact Number"
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label>Delivery Address</label>
          <textarea
            name="deliveryAddress"
            placeholder="Delivery Address"
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-600 p-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Please wait..." : "Place Order"}
        </button>
      </form>

      {/* Order Confirmation Modal */}

      <Dialog
        open={!!order}
        onOpenChange={(open) => {
          if (!open) {
            setOrder(null)
          }
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-2xl sm:max-w-xl">
          {/* Modal Header */}
          <DialogHeader className="items-center text-center">
            <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-9 w-9 text-green-600" />
            </div>

            <DialogTitle className="text-2xl font-bold">
              Order Placed Successfully!
            </DialogTitle>

            <DialogDescription>
              Your order has been created. Review your details below.
            </DialogDescription>
          </DialogHeader>

          {order && (
            <div className="space-y-5">
              {/* Order ID and Status */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted p-4">
                <div>
                  <p className="text-xs text-muted-foreground">ORDER ID</p>
                  <p className="font-semibold">#{order._id}</p>
                </div>

                <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                  Unpaid
                </Badge>
              </div>

              {/* Customer Information */}
              <div className="space-y-3">
                <h3 className="font-semibold">Delivery Information</h3>

                <div className="space-y-3 rounded-xl border p-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Customer</p>
                      <p className="font-medium">{order.customerName}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="font-medium">{order.contactNumber}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Delivery Address
                      </p>
                      <p className="font-medium">{order.deliveryAddress}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Ordered Products */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">Order Summary</h3>
                  <Badge variant="secondary">{order.totalQuantity} Items</Badge>
                </div>
              </div>

              <Separator />

              {/* Total Price */}
              <div className="flex items-center justify-between rounded-xl bg-green-50 p-4">
                <div>
                  <p className="text-sm text-green-700">Total Amount</p>
                  <p className="text-xs text-green-700">
                    Including all products
                  </p>
                </div>

                <p className="text-2xl font-bold text-green-700">
                  ৳{order.totalPrice}
                </p>
              </div>
              <button
                type="button"
                onClick={handlePayNow}
                disabled={paymentLoading}
                className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {paymentLoading ? "Redirecting to Stripe..." : "Pay Now"}
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
