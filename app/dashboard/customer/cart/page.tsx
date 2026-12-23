import CartList from "@/components/cart/CartList"
import { getMyCartAction } from "@/lib/actions/cart"


export default async function CartPage() {
  const result = await getMyCartAction()

  if (!result.success) {
    return (
      <div className="rounded-lg border p-6 text-center">
        <p className="text-red-500">
          {result.message || "Failed to load cart"}
        </p>
      </div>
    )
  }

  const { carts, totalQuantity, totalPrice } = result.data

  return (
    <div className="space-y-6 w-full px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          My Cart
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review your selected products
        </p>
      </div>

      <CartList
        carts={carts}
        totalQuantity={totalQuantity}
        totalPrice={totalPrice}
      />
    </div>
  )
}