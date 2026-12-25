"use client"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type OrderStatusBadge = {
  pending: string
  processing: string
  delivered: string
  cancelled: string
}

type PaymentStatusBadge = {
  paid: string
  unpaid: string
}

const orderStatusVariant: OrderStatusBadge = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200/50",
  processing: "bg-blue-100 text-blue-700 border-blue-200/50",
  delivered: "bg-green-100 text-green-700 border-green-200/50",
  cancelled: "bg-red-100 text-red-700 border-red-200/50",
}

const paymentStatusVariant: PaymentStatusBadge = {
  paid: "bg-green-100 text-green-700 border-green-200/50",
  unpaid: "bg-orange-100 text-orange-700 border-orange-200/50",
}

interface OrderProduct {
  storeName: string
}

interface IOrder {
  _id: string
  products: OrderProduct[]
  createdAt: string
  totalPrice: number
  paymentStatus: "paid" | "unpaid"
  orderStatus: "pending" | "processing" | "delivered" | "cancelled"
}

interface OrderCustomerTableProps {
  orders: IOrder[]
}

export default function OrderCustomerTable({ orders }: OrderCustomerTableProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className={cn("px-4 py-3 font-semibold text-gray-700", "w-[12%]")}>
                Order #
              </th>
              <th className={cn("px-4 py-3 font-semibold text-gray-700", "w-[25%]")}>
                Store
              </th>
              <th className={cn("px-4 py-3 font-semibold text-gray-700", "w-[20%]")}>
                Order Date
              </th>
              <th className={cn("px-4 py-3 font-semibold text-gray-700", "w-[15%]")}>
                Total Amount
              </th>
              <th className={cn("px-4 py-3 font-semibold text-gray-700", "w-[14%]")}>
                Payment Status
              </th>
              <th className={cn("px-4 py-3 font-semibold text-gray-700", "w-[14%]")}>
                Order Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => {
              const orderNumber = order._id
                ? String(order._id).slice(-6).toUpperCase()
                : "N/A"
              const storeNames = [
                ...new Set(
                  order.products?.map((p) => p.storeName) || []
                ),
              ].join(", ")
              const orderDate = new Date(order.createdAt).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                },
              )
              const totalAmount = order.totalPrice
                ? order.totalPrice.toFixed(2)
                : "0.00"
              const paymentStatus = order.paymentStatus || "unpaid"
              const orderStatus = order.orderStatus || "pending"

              return (
                <tr
                  key={order._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-gray-900">
                    #{orderNumber}
                  </td>
                  <td className="px-4 py-3 text-gray-700">
                    <span className="truncate block max-w-[120px]">
                      {storeNames}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{orderDate}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    ৳{totalAmount}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={
                        paymentStatusVariant[
                          paymentStatus as keyof PaymentStatusBadge
                        ] || "bg-gray-100 text-gray-700"
                      }
                    >
                      {paymentStatus.charAt(0).toUpperCase() +
                        paymentStatus.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant="outline"
                      className={
                        orderStatusVariant[
                          orderStatus as keyof OrderStatusBadge
                        ] || "bg-gray-100 text-gray-700"
                      }
                    >
                      {orderStatus.charAt(0).toUpperCase() +
                        orderStatus.slice(1)}
                    </Badge>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
