
"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { verifyCheckoutSessionAction } from "@/lib/actions/payment"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"
import Link from "next/link"

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")

  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setMessage("Payment session not found")
        setLoading(false)
        return
      }

      const result = await verifyCheckoutSessionAction(sessionId)

      if (result.success) {
        setSuccess(true)
        setMessage("Your payment was successful!")
      } else {
        setMessage(result.message || "Payment verification failed")
      }

      setLoading(false)
    }

    verifyPayment()
  }, [sessionId])

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-green-600" />
        <p className="text-lg font-medium">
          Verifying your payment...
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-lg">
        {success ? (
          <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-600" />
        ) : (
          <XCircle className="mx-auto mb-4 h-16 w-16 text-red-500" />
        )}

        <h1 className="mb-3 text-2xl font-bold">
          {success ? "Payment Successful!" : "Payment Failed"}
        </h1>

        <p className="mb-6 text-gray-600">
          {message}
        </p>

        <Link
          href="/"
          className="inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
