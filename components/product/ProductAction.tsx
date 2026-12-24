"use client"

import { useState } from "react"
import { MoreVertical, Edit3, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { IProduct } from "@/types/type"
import UpdateProduct from "./UpdateProduct"
import DeleteProduct from "./ProductDeleteDialogue"

export default function ProductActions({ product }: { product: IProduct }) {
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Open actions" className="rounded-md p-2 hover:bg-muted">
          <MoreVertical className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setEditOpen(true)}>
            <Edit3 className="mr-2 size-4" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setDeleteOpen(true)} className="text-destructive">
            <Trash2 className="mr-2 size-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <UpdateProduct product={product} open={editOpen} setOpen={setEditOpen} />
      <DeleteProduct productId={product._id} open={deleteOpen} setOpen={setDeleteOpen} />
    </>
  )
}