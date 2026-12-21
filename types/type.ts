export type FeaturedProduct = {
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
