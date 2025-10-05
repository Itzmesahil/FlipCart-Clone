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
