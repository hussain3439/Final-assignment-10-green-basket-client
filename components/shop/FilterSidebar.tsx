"use client"

import * as React from "react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  Filter,
  Apple,
  Carrot,
  Egg,
  Wine,
  Package,
  Drumstick,
  Croissant,
  Fish,
} from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

const CATEGORIES = [
  { name: "Fruits", icon: Apple },
  { name: "Vegetables", icon: Carrot },
  { name: "Dairy", icon: Egg },
  { name: "Drinks", icon: Wine },
  { name: "Snacks", icon: Package },
  { name: "Meat", icon: Drumstick },
  { name: "Bakery", icon: Croissant },
  { name: "Seafood", icon: Fish },
]

export function FilterSidebar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target

    // console.log(name, value)

    const params = new URLSearchParams(window.location.search)

    params.set(name, value)

    router.push(`/shop?${params.toString()}`)
  }
  const handleClearFilter = () => {
    router.push("/shop")
  }

  return (
    <Card className="w-full max-w-md border-green-100">
      <CardHeader className="grid grid-cols-[1fr_auto] gap-4 pb-2">
        <div className="flex items-center gap-2">
          <Filter className="size-5 text-green-600" />
          <CardTitle className="font-medium">Filters</CardTitle>
        </div>

        <CardAction>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClearFilter}
            className="text-green-600 hover:bg-green-50 hover:text-green-700"
          >
            Clear All
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-5 py-0">
        {/* Categories */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Categories
          </h3>

          {CATEGORIES.map(({ name, icon: Icon }) => (
            <label
              key={name}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="radio"
                name="category"
                value={name}
                checked={searchParams.get("category") === name}
                onChange={handleInputChange}
                style={{ accentColor: "#16a34a" }}
                className="size-4"
              />

              <Icon className="size-4 text-green-600" />
              <span>{name}</span>
            </label>
          ))}
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm font-medium">
            <span>Maximum Price</span>
            {/* <span className="text-green-600">৳{priceRange}</span> */}
          </div>

          <input
            type="range"
            name="maxPrice"
            min={0}
            max={500}
            step={10}
            value={Number(searchParams.get("maxPrice") || 500)}
            onChange={handleInputChange}
            className="w-full cursor-pointer accent-green-600"
          />

          <div className="flex justify-between text-xs text-muted-foreground">
            <span>৳0</span>
            <span>৳500+</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
