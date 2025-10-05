import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const upsertSchema = z.object({
  productId: z.string(),
  qty: z.number().int().min(1),
})
const removeSchema = z.object({ productId: z.string() })

function getCart(req: NextRequest) {
  const raw = req.cookies.get("cart")?.value || "[]"
  try {
    return JSON.parse(raw) as Array<{ productId: string; qty: number }>
  } catch {
    return []
  }
}
function setCart(res: NextResponse, items: Array<{ productId: string; qty: number }>) {
  res.cookies.set("cart", JSON.stringify(items), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  })
}

export async function GET(req: NextRequest) {
  const items = getCart(req)
  return NextResponse.json({ items })
}

export async function POST(req: NextRequest) {
  const data = upsertSchema.parse(await req.json())
  const items = getCart(req)
  const found = items.find((it) => it.productId === data.productId)
  if (found) found.qty += data.qty
  else items.push({ productId: data.productId, qty: data.qty })
  const res = NextResponse.json({ items })
  setCart(res, items)
  return res
}

export async function PATCH(req: NextRequest) {
  const data = upsertSchema.parse(await req.json())
  const items = getCart(req)
  const idx = items.findIndex((it) => it.productId === data.productId)
  if (idx >= 0) items[idx].qty = data.qty
  const res = NextResponse.json({ items })
  setCart(res, items)
  return res
}

export async function DELETE(req: NextRequest) {
  const data = removeSchema.parse(await req.json())
  let items = getCart(req)
  items = items.filter((it) => it.productId !== data.productId)
  const res = NextResponse.json({ items })
  setCart(res, items)
  return res
}
