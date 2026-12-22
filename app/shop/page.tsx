import ShopLayout from "@/components/shop/ShopLayout"
import { IProduct } from "@/types/type"
import { getAllProducts } from "@/lib/actions/product"
import { Pagination } from "@/components/shared/Pagination"

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const search = await searchParams
  // console.log(search, 'search params is ')

  const urlSearch = new URLSearchParams(search as Record<string, string>)
  const query = urlSearch.toString()
  console.log("search params is ", query)
  let products: IProduct[] = []
  let error: string | null = null

  let pagination = {
    currentPage: 1,
    limit: 6,
    totalProducts: 0,
    totalPages: 0,
  }

  try {
    const result = await getAllProducts(query)

    products = result.products
    pagination = result.pagination

    // console.log(products, 'all products')
  } catch (err) {
    error =
      err instanceof Error
        ? err.message
        : "Something went wrong while loading products."
  }

  // Friendly error state
  if (error) {
    return (
      <main className="min-h-screen bg-green-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-xl border border-destructive/20 bg-destructive/5 p-4 py-20 text-center text-destructive">
          <p className="text-sm font-medium">{error}</p>
          <p className="mt-2 text-xs text-destructive/70">
            Please check your connection and try again.
          </p>
        </div>
      </main>
    )
  }

  return (
    <>
      <ShopLayout products={products} />

      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
      />
    </>
  )
}
