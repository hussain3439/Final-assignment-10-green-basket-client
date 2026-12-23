import Link from "next/link"
import { Plus, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { IProduct } from "@/types/type"
import { getMyProductsAction } from "@/lib/actions/product"
import { ProductManager } from "@/components/product/ProductManager"

export default async function MyStorePage() {
  const result = await getMyProductsAction()

  if (result.error) {
    return (
      <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/dashboard/manager" className="hover:text-green-600">
              Manager
            </Link>
            <span>/</span>
            <span className="text-foreground">My Store</span>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-xl p-6 text-red-800">
            <p className="font-medium">Failed to load products</p>
            <p className="mt-1 text-sm">{result.error}</p>
          </div>
        </div>
      </div>
    )
  }

  const products: IProduct[] = result.products || []

  return (
    <div className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Store</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your products
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/manager/products/add"
              className="bg-green-600 text-white hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center"
            >
              <Plus className="mr-2 size-4" /> Add Product
            </Link>
            <Button
              variant="outline"
              className="flex items-center gap-2"
            >
              <RefreshCw className="size-4" /> Refresh
            </Button>
          </div>
        </div>

        {/* Empty state */}
        {products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Plus className="size-16 text-green-200 mb-4" />
            <h3 className="text-lg font-medium text-foreground">
              No products yet
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              You havent added any products to your store yet.
            </p>
            <Link
              href="/dashboard/manager/products/add"
              className="mt-6 inline-block bg-green-600 text-white hover:bg-green-700 px-6 py-2 rounded-lg text-sm font-medium"
            >
              <Plus className="mr-2 size-4" /> Add Your First Product
            </Link>
          </div>
        )}

        {/* Product Manager (client component with table + dialogs) */}
        {products.length > 0 && <ProductManager products={products} />}
      </div>
    </div>
  )
}
