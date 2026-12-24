import Link from "next/link"
import { Plus } from "lucide-react"
import type { IProduct } from "@/types/type"
import { getMyProductsAction } from "@/lib/actions/product"
import { ProductTable } from "@/components/product/ProductTable"

export default async function MyStorePage() {
  // load data on the server
  const result = await getMyProductsAction()
  const products: IProduct[] = result.products || []

  return (
    <div className="min-h-screen bg-green-50 px-4 py-8 dark:bg-background sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">My Store</h1>
            <p className="mt-1 text-sm text-muted-foreground">Manage your products</p>
          </div>
          <Link
            href="/dashboard/manager/add"
            className="flex items-center justify-center rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            <Plus className="mr-2 size-4" /> Add Product
          </Link>
        </div>

        {result.error ? (
          <p className="rounded-xl border border-destructive/30 p-6 text-destructive">{result.error}</p>
        ) : products.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">No products yet</p>
        ) : (
          <ProductTable products={products} />
        )}
      </div>
    </div>
  )
}