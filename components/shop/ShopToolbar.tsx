"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, X } from "lucide-react"
import { FormEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"

interface ShopToolbarProps {
  total: number
  showFilters: boolean
  onToggleFilters: () => void
}

export function ShopToolbar({total,showFilters,onToggleFilters}: ShopToolbarProps) {

  const router = useRouter()
  const searchParams = useSearchParams()

  const currentSort = searchParams.get("sort") || "newest" // for sorting

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const data = Object.fromEntries(formData.entries())
    // console.log(data)

    const search = data.searchField

    // console.log(search)

    const params = new URLSearchParams()
    params.set("search", search as string)

    router.push(`/shop?${params.toString()}`)
  }

  // sort function
  const handleSortChange = (value: string | null) => {
    if (!value) return

    const params = new URLSearchParams(searchParams.toString())

    if (value === "newest") {
      params.delete("sort")
    } else {
      params.set("sort", value)
    }

    params.delete("page")
    const query = params.toString()

    router.push(query ? `/shop?${query}` : "/shop", { scroll: false })
  }

  return (
    <Card className="w-full rounded-xl border border-border bg-white">
      <CardContent className="px-4 py-3">
        <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
          {/* Left: filters toggle + product count */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleFilters}
              className="flex items-center gap-1.5 text-sm"
            >
              <X className="size-4" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
            <span className="text-sm text-muted-foreground">
              {total} products found
            </span>
          </div>

          {/* Right: search + sort */}
          <div className="flex w-full flex-col items-center gap-2 lg:w-auto lg:flex-row">
            <form onSubmit={handleSearch} className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                name="searchField"
                placeholder="Search products..."
                className="pl-10 text-sm"
              />
            </form>

            <div className="flex w-full items-center gap-2 lg:w-auto">
              {/* Plain text label (SelectLabel only works inside SelectGroup) */}
              <span className="text-sm whitespace-nowrap text-muted-foreground">
                Sort by:
              </span>
              <Select value={currentSort} onValueChange={handleSortChange}>
                <SelectTrigger className="w-48 text-sm">
                  <SelectValue placeholder="Newest" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
