import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IProduct } from "@/types/type";


// This card only shows data. The heart and plus buttons are just visual, they do nothing.
export default function ProductCard({ product }: { product: IProduct }) {
  // If discountedPrice exists, it is the selling price and price is the old price
  const hasDiscount =
    typeof product.discountedPrice === "number" &&
    product.discountedPrice < product.price;

  return (
    <Card className="w-full aspect-[4/5] group relative overflow-hidden rounded-2xl border border-border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-transparent">
      {/* Image */}
      <div className="relative w-full h-[60%] overflow-hidden">
        <Image
          fill
          src={product.productImage}
          alt={product.productName}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 250px"
        />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <Badge className="bg-green-100 text-green-700 border-transparent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-tighter">
            {product.category}
          </Badge>
        </div>

        {/* Heart icon (visual only) */}
        <div className="absolute top-3 right-3 size-8 rounded-full bg-white/90 border border-border flex items-center justify-center shadow-sm">
          <Heart className="size-4" />
        </div>
      </div>

      <CardContent className="px-3 pt-3 pb-2">
        {/* Name + unit */}
        <div className="flex items-baseline justify-between gap-1 mb-1">
          <h3 className="font-semibold text-sm leading-tight">
            {product.productName}
          </h3>
          <span className="text-xs text-muted-foreground shrink-0">
            {product.unit}
          </span>
        </div>

        {/* Price + plus icon (visual only) */}
        <div className="flex items-baseline justify-between gap-2 mt-1">
          <div className="flex items-baseline gap-1">
            <span className="font-bold text-green-700 text-sm">
              ${(hasDiscount ? product.discountedPrice! : product.price).toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          <Button
            size="icon-sm"
            className="bg-green-600 text-white hover:bg-green-700 border-transparent shrink-0"
            aria-label="Add to cart"
          >
            <Plus className="size-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}