"use client"

import { Suspense, useEffect, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, XCircle, Loader2, LayoutDashboard, Home } from "lucide-react"

import { verifyCheckoutSessionAction } from "@/lib/actions/payment"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

function PaymentResult() {
  const sessionId = useSearchParams().get("session_id")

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

      setSuccess(result.success)
      setMessage(result.message || "Payment verification failed")
      setLoading(false)
    }

    verifyPayment()
  }, [sessionId])

  if (loading) return <Loading />

  return (
    <Card className="w-full max-w-md text-center shadow-xl">
      <CardHeader className="justify-items-center gap-3">
        <div className={`rounded-full p-4 ${success ? "bg-green-500/10" : "bg-red-500/10"}`}>
          {success ? (
            <CheckCircle2 className="size-14 text-green-600" />
          ) : (
            <XCircle className="size-14 text-red-500" />
          )}
        </div>
        <CardTitle className="text-2xl font-bold">
          {success ? "Payment Successful!" : "Payment Failed"}
        </CardTitle>
        <CardDescription className="text-base">{message}</CardDescription>
      </CardHeader>

      <CardContent className="text-sm text-muted-foreground">
        {success
          ? "Thank you for your order. You can track it from your dashboard."
          : "Please check your order from the dashboard."}
      </CardContent>

      <CardFooter className="flex-col gap-3 sm:flex-row">
        <Link href="/dashboard/customer" className={buttonVariants({ className: "w-full sm:flex-1" })}>
          <LayoutDashboard className="size-4" />
          Go to Dashboard
        </Link>
        <Link href="/" className={buttonVariants({ variant: "outline", className: "w-full sm:flex-1" })}>
          <Home className="size-4" />
          Back to Home
        </Link>
      </CardFooter>
    </Card>
  )
}

function Loading() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="size-12 animate-spin text-green-600" />
      <p className="text-lg font-medium">Verifying your payment...</p>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Suspense fallback={<Loading />}>
        <PaymentResult />
      </Suspense>
    </main>
  )
}