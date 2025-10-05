import { type NextRequest, NextResponse } from "next/server"
import { verifyAuthToken } from "@/lib/auth"
import { dbCreateOrder, dbGetOrdersForUser } from "@/lib/data"

function getCart(req: NextRequest) {
  const raw = req.cookies.get("cart")?.value || "[]"
  try {
    return JSON.parse(raw) as Array<{ productId: string; qty: number }>
  } catch {
    return []
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth")?.value
  if (!token) return NextResponse.json([], { status: 200 })
  try {
    const payload = await verifyAuthToken(token)
    const orders = await dbGetOrdersForUser(payload.uid)
    return NextResponse.json(orders)
  } catch {
    return NextResponse.json([], { status: 200 })
  }
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") || ""
  let body: any = null
  if (contentType.includes("application/json")) {
    try {
      body = await req.json()
    } catch {
      body = null
    }
  }

  // Test flow: allow placing an order without auth if explicitly marked as test
  if (body?.test === true) {
    const now = new Date().toISOString()
    const id = `test_${Math.random().toString(36).slice(2, 10)}`
    const res = NextResponse.json({
      id,
      userId: "test-user",
      items: Array.isArray(body.items) ? body.items : [],
      total: Number(body.total) || 0,
      paymentMethod: body.paymentMethod || "cod",
      createdAt: now,
      test: true,
      message: "This is testing, created for test. Thanks for testing in all payment options.",
    })
    // clear cart cookie (immediately expire)
    res.cookies.set("cart", "[]", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 })
    return res
  }

  const token = req.cookies.get("auth")?.value
  if (!token) return NextResponse.json({ message: "Login required" }, { status: 401 })
  try {
    const payload = await verifyAuthToken(token)
    const items = getCart(req)
    if (items.length === 0) return NextResponse.json({ message: "Cart is empty" }, { status: 400 })

    const order = await dbCreateOrder(payload.uid, items)
    const res = NextResponse.json(order)
    // clear cart after successful order
    res.cookies.set("cart", "[]", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 })
    return res
  } catch (e) {
    return NextResponse.json({ message: "Failed to create order" }, { status: 500 })
  }
}
