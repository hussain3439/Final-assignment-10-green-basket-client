import Image from "next/image"
import { getMyCartAction } from "@/lib/actions/cart"
import CheckoutForm from "@/components/payment/CheckoutForm"

export default async function PaymentPage() {
  const result = await getMyCartAction()

  if (!result.success) {
    return <p className="p-6 text-red-500">{result.message}</p>
  }

  const { carts, totalQuantity, totalPrice } = result.data

  if (!carts || carts.length === 0) {
    return <p className="p-6">Your cart is empty.</p>
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-2">
      {/* Order Summary */}
      <div>
        <h1 className="mb-6 text-2xl font-bold">Order Summary</h1>

        {carts.map((item:any) => (
          <div
            key={item._id}
            className="mb-4 flex items-center gap-4 border-b pb-4"
          >
            <Image
              src={item.productImage}
              alt={item.productName}
              width={64}
              height={64}
              className="size-16 rounded-lg object-cover"
            />

            <div className="flex-1">
              <h3>{item.productName}</h3>
              <p>Quantity: {item.quantity}</p>
            </div>

            <p>৳{item.price * item.quantity}</p>
          </div>
        ))}

        <div className="mt-6 space-y-3">
          <p>Total Quantity: {totalQuantity}</p>
          <p className="font-bold">Total Price: ৳{totalPrice}</p>
        </div>
      </div>

      {/* Delivery Information */}
      <div>
        <h2 className="mb-4 text-xl font-semibold">Delivery Information</h2>

        <CheckoutForm />
      </div>
    </div>
  )
}
