// Dummy in-memory data for products and users (demo only)

import type { Product, User, Order } from "./types"
import crypto from "crypto"
import { getDb } from "./db"

export const products: Product[] = [
  {
    id: "p1",
    title: "Smartphone XYZ 5G",
    description: "Powerful 5G smartphone with AMOLED display and 128GB storage.",
    category: "Mobiles",
    price: 19999,
    imageUrl: "https://example.com/smartphone_xyz_5g.jpg",
  },
  {
    id: "p2",
    title: "Noise Cancelling Headphones",
    description: "Over-ear, long battery life, deep bass and clear mids.",
    category: "Audio",
    price: 4999,
    imageUrl: "https://example.com/noise_cancelling_headphones.jpg",
  },
  {
    id: "p3",
    title: 'Gaming Laptop 15"',
    description: "RTX graphics, 16GB RAM, 512GB SSD for high FPS gaming.",
    category: "Laptops",
    price: 79999,
    imageUrl: "https://example.com/gaming_laptop_15.jpg",
  },
  {
    id: "p4",
    title: "Stainless Steel Water Bottle",
    description: "Keeps beverages hot or cold for hours, 1L capacity.",
    category: "Home & Kitchen",
    price: 899,
    imageUrl: "https://example.com/stainless_steel_water_bottle.jpg",
  },
  {
    id: "p5",
    title: "Wireless Bluetooth Speaker",
    description: "Portable, waterproof, and punchy sound.",
    category: "Audio",
    price: 3299,
    imageUrl: "https://example.com/wireless_bluetooth_speaker.jpg",
  },
  {
    id: "p6",
    title: "Mechanical Keyboard",
    description: "Tactile switches, per-key RGB, compact 75% layout.",
    category: "Computers",
    price: 5999,
    imageUrl: "https://example.com/mechanical_keyboard.jpg",
  },
]

const userStore: Record<string, User> = {}

export function hashPassword(pw: string) {
  return crypto.createHash("sha256").update(pw).digest("hex")
}

export function findUserByEmail(email: string) {
  return Object.values(userStore).find((u) => u.email.toLowerCase() === email.toLowerCase()) || null
}

export function createUser(email: string, password: string): User {
  const id = "u_" + Math.random().toString(36).slice(2, 10)
  const user: User = { id, email, passwordHash: hashPassword(password) }
  userStore[id] = user
  return user
}

export async function dbFindUserByEmail(email: string): Promise<User | null> {
  const db = getDb()
  const [rows] = await db.query(
    "SELECT id, email, password_hash AS passwordHash FROM users WHERE LOWER(email)=LOWER(?) LIMIT 1",
    [email],
  )
  const list = rows as Array<{ id: string; email: string; passwordHash: string }>
  return list[0] || null
}

export async function dbCreateUser(email: string, password: string): Promise<User> {
  const db = getDb()
  const id = "u_" + Math.random().toString(36).slice(2, 10)
  const passwordHash = hashPassword(password)
  await db.query("INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)", [id, email, passwordHash])
  return { id, email, passwordHash }
}

export async function dbGetDistinctCategories(): Promise<string[]> {
  const db = getDb()
  const [rows] = await db.query("SELECT DISTINCT category FROM products ORDER BY category ASC")
  return (rows as Array<{ category: string }>).map((r) => r.category)
}

export type ProductFilters = {
  category?: string | null
  q?: string | null
  minPrice?: number
  maxPrice?: number
}

export async function dbGetProducts(filters: ProductFilters = {}): Promise<Product[]> {
  const db = getDb()
  const where: string[] = []
  const args: any[] = []

  if (filters.category) {
    where.push("category = ?")
    args.push(filters.category)
  }
  if (filters.q) {
    where.push("(LOWER(title) LIKE ? OR LOWER(description) LIKE ?)")
    const q = `%${filters.q.toLowerCase()}%`
    args.push(q, q)
  }
  if (typeof filters.minPrice === "number") {
    where.push("price >= ?")
    args.push(filters.minPrice)
  }
  if (typeof filters.maxPrice === "number") {
    where.push("price <= ?")
    args.push(filters.maxPrice)
  }

  const sql = `SELECT id, title, description, category, price, image_url AS imageUrl FROM products${
    where.length ? " WHERE " + where.join(" AND ") : ""
  } ORDER BY id ASC`
  const [rows] = await db.query(sql, args)
  return rows as Product[]
}

export async function dbGetProductsByIds(ids: string[]): Promise<Map<string, Product>> {
  if (ids.length === 0) return new Map()
  const db = getDb()
  const placeholders = ids.map(() => "?").join(",")
  const [rows] = await db.query(
    `SELECT id, title, description, category, price, image_url AS imageUrl FROM products WHERE id IN (${placeholders})`,
    ids,
  )
  const list = rows as Product[]
  return new Map(list.map((p) => [p.id, p]))
}

export async function dbCreateOrder(userId: string, items: Array<{ productId: string; qty: number }>) {
  const db = getDb()
  const productIds = Array.from(new Set(items.map((i) => i.productId)))
  const productMap = await dbGetProductsByIds(productIds)

  // compute detailed items and total
  const detailed = items.map((it) => {
    const p = productMap.get(it.productId)
    if (!p) throw new Error(`Product not found: ${it.productId}`)
    return { productId: it.productId, qty: it.qty, price: p.price }
  })
  const total = detailed.reduce((s, it) => s + it.price * it.qty, 0)

  const orderId = "o_" + Math.random().toString(36).slice(2, 10)
  await db.query("INSERT INTO orders (id, user_id, total) VALUES (?, ?, ?)", [orderId, userId, total])

  const values: any[] = []
  const tuples = detailed
    .map((it) => {
      const id = "oi_" + Math.random().toString(36).slice(2, 10)
      values.push(id, orderId, it.productId, it.qty, it.price)
      return "(?, ?, ?, ?, ?)"
    })
    .join(",")

  await db.query(`INSERT INTO order_items (id, order_id, product_id, qty, price) VALUES ${tuples}`, values)

  const order: Order = {
    id: orderId,
    userId,
    items: detailed,
    total,
    createdAt: new Date().toISOString(),
  }
  return order
}

export async function dbGetOrdersForUser(userId: string): Promise<Order[]> {
  const db = getDb()
  const [ordersRows] = await db.query(
    "SELECT id, user_id AS userId, total, created_at FROM orders WHERE user_id=? ORDER BY created_at DESC",
    [userId],
  )
  const orders = ordersRows as Array<{ id: string; userId: string; total: number; created_at: Date }>

  if (orders.length === 0) return []

  const orderIds = orders.map((o) => o.id)
  const placeholders = orderIds.map(() => "?").join(",")
  const [itemsRows] = await db.query(
    `SELECT order_id AS orderId, product_id AS productId, qty, price FROM order_items WHERE order_id IN (${placeholders})`,
    orderIds,
  )
  const items = itemsRows as Array<{ orderId: string; productId: string; qty: number; price: number }>

  const grouped = new Map<string, Order>()
  for (const o of orders) {
    grouped.set(o.id, {
      id: o.id,
      userId: o.userId,
      items: [],
      total: o.total,
      createdAt: o.created_at.toISOString(),
    })
  }
  for (const it of items) {
    const entry = grouped.get(it.orderId)
    if (entry) entry.items.push({ productId: it.productId, qty: it.qty, price: it.price })
  }
  return Array.from(grouped.values())
}

export type ProductCreateInput = {
  title: string
  description?: string
  category?: string
  price: number
  imageUrl?: string
}

export async function dbCreateProduct(input: ProductCreateInput): Promise<Product> {
  const id = "p_" + Math.random().toString(36).slice(2, 10)
  const row: Product = {
    id,
    title: input.title,
    description: input.description || "",
    category: input.category || "Misc",
    price: input.price,
    imageUrl: input.imageUrl,
  }

  try {
    const db = getDb()
    await db.query(
      "INSERT INTO products (id, title, description, category, price, image_url) VALUES (?, ?, ?, ?, ?, ?)",
      [row.id, row.title, row.description, row.category, row.price, row.imageUrl || null],
    )
    return row
  } catch (err) {
    // If DB is not available, fall back to in-memory for demo
    // console.log("[v0] dbCreateProduct fallback:", err)
    products.push(row)
    return row
  }
}
