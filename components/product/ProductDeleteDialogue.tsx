"use client"

import { useState } from "react"
import { Trash2 } from "lucide-react"
import { deleteProductAction } from "@/lib/actions/product"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface ProductDeleteDialogueProps {
  productId: string
  open: boolean
  onClose: () => void
  onDelete: () => void
}

export default function ProductDeleteDialogue({
  productId,
  open,
  onClose,
  onDelete,
}: ProductDeleteDialogueProps) {
  const [submitting, setSubmitting] = useState(false)

  const handleConfirm = async () => {
    setSubmitting(true)
    try {
      const result = await deleteProductAction(productId)

      if (result.success) {
        toast.success(result.message)
        onDelete()
      } else {
        toast.error(result.message)
      }
    } catch {
      toast.error("Failed to delete product")
    } finally {
      setSubmitting(false)
      onClose()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Product</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this product? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirm}
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Trash2 className="mr-2 size-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="mr-2 size-4" />
                Delete
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
