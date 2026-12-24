import Link from "next/link"
import CartList from "@/components/cart/CartList"
import { getMyCartAction } from "@/lib/actions/cart"

export default async function CartPage() {
  const result = await getMyCartAction()

  if (!result.success) {
    return (
      <div className="rounded-lg border p-6 text-center">
        <p className="text-red-500">{result.message || "Failed to load cart"}</p>
      </div>
    )
  }

  const { carts, totalQuantity, totalPrice } = result.data

  return (
    <div className="min-h-screen w-full bg-white">
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
        <nav className="text-sm text-gray-500">
          <Link href="/" className="hover:text-green-600">Home</Link>
          {" / "}
          <span className="text-gray-900">Cart</span>
        </nav>

        <CartList carts={carts} totalQuantity={totalQuantity} totalPrice={totalPrice} />
      </div>
    </div>
  )
}