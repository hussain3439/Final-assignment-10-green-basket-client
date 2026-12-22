export type IProduct = {
  _id?: string
  storeManagerId: string
  storeName: string
  productName: string
  description: string
  productImage: string
  category: string
  price: number
  unit: string
  discountedPrice?: number | null
  stockQuantity: number
  createdAt: Date
  updatedAt: Date
}
export interface ProductPagination {
  currentPage: number
  limit: number
  totalProducts: number
  totalPages: number
}

export interface GetAllProductsResponse {
  products: IProduct[]
  pagination: ProductPagination
}
