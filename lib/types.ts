export type Product = {
  id: string
  title: string
  description: string
  category: string
  price: number
  imageUrl?: string
}

export type CartItem = { productId: string; qty: number }
export type User = { id: string; email: string; passwordHash: string }
export type Order = {
  id: string
  userId: string
  items: Array<{ productId: string; qty: number; price: number }>
  total: number
  createdAt: string
}

export type PaymentMethod = "netbanking" | "cod" | "credit" | "debit" | "upi"
