import Link from "next/link"
import { getStoreOrdersAction } from "@/lib/actions/order"
import OrderManagerTable from "@/components/manager/OrderManagerTable"
import { Loader2 } from "lucide-react"

export default async function ManageOrdersPage() {
  const result = await getStoreOrdersAction()

  if (!result.success) {
    return (
      <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-lg border border-red-100 bg-red-50 p-6 text-center">
            <h2 className="text-lg font-semibold text-red-800">
              Error loading orders
            </h2>
            <p className="mt-2 text-sm text-red-700">
              {result.message || "Something went wrong"}
            </p>
          </div>
        </div>
      </div>
    )
  }

  const orders = result.data?.orders || []

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Loader2 className="mb-4 size-12 text-green-200" />
            <h2 className="text-lg font-semibold text-gray-900">
              No orders yet
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              You havent received any orders yet.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/dashboard/manager" className="hover:text-green-600">
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-gray-900">Manage Orders</span>
        </nav>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Manage Orders
              </h1>
              <p className="text-sm text-gray-600">
                View your store orders
              </p>
            </div>
          </div>

          <OrderManagerTable orders={orders} />
        </div>
      </div>
    </div>
  )
}
