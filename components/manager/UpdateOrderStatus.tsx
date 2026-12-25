"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { updateOrderStatusAction } from "@/lib/actions/order"
import { IOrder } from "@/types/type"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// কোন status থেকে কোন status-এ যাওয়া যাবে
const ALLOWED_TRANSITIONS: Record<IOrder["orderStatus"], IOrder["orderStatus"][]> = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["processing", "cancelled"],
  processing: ["ready_for_delivery"],
  ready_for_delivery: ["out_for_delivery"],
  out_for_delivery: ["delivered"],
  delivered: [],
  cancelled: [],
}

export default function UpdateOrderStatus({ order }: { order: IOrder }) {
  const router = useRouter()
  const [updating, setUpdating] = useState(false)
  const [openCancel, setOpenCancel] = useState(false)

  const allowed = ALLOWED_TRANSITIONS[order.orderStatus || "pending"] || []

  const updateStatus = async (status: string) => {
    setUpdating(true)
    try {
      const result = await updateOrderStatusAction(order._id, status)

      if (result.success) {
        toast.success(result.message || "Order status updated")
        router.refresh()
      } else {
        toast.error(result.message || "Failed to update status")
      }
    } catch {
      toast.error("Something went wrong")
    } finally {
      setUpdating(false)
    }
  }

  if (allowed.length === 0) return null

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline" size="sm" disabled={updating} />}
        >
          Change Status
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          {allowed.map((status) => (
            <DropdownMenuItem
              key={status}
              variant={status === "cancelled" ? "destructive" : "default"}
              onClick={() =>
                status === "cancelled" ? setOpenCancel(true) : updateStatus(status)
              }
              className="capitalize"
            >
              {status === "cancelled" ? "Cancel Order" : status.replace(/_/g, " ")}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={openCancel} onOpenChange={setOpenCancel}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Order</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel this order? This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>No</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                setOpenCancel(false)
                updateStatus("cancelled")
              }}
            >
              Yes, Cancel
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}