export type IProduct = {
  _id: string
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

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "ready_for_delivery"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"

export type PaymentStatus = "paid" | "unpaid"

export interface OrderProduct {
  productId: string
  productName: string
  productImage: string
  storeName: string
  price: number
  quantity: number
}

export interface IOrder {
  _id: string
  userId: string
  customerName: string
  contactNumber: string
  deliveryAddress: string
  products: OrderProduct[]
  totalQuantity: number
  totalPrice: number
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  createdAt: Date | string
}
