
"use client"

import { Button } from "@/components/ui/button"
import { useRouter, useSearchParams } from "next/navigation"

interface ProductPaginationProps {
  currentPage: number
  totalPages: number
}

export function Pagination({
  currentPage,
  totalPages,
}: ProductPaginationProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return

    const params = new URLSearchParams(searchParams.toString())

    params.set("page", page.toString())

    router.push(`/shop?${params.toString()}`, {
      scroll: false,
    })
  }

  if (totalPages <= 1) return null

  return (
    <div className="mt-8 flex items-center justify-center gap-2">

      {/* Previous Button */}
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Previous
      </Button>

      {/* Page Number */}
      <span className="px-3 text-sm">
        Page {currentPage} of {totalPages}
      </span>

      {/* Next Button */}
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next
      </Button>

    </div>
  )
}
