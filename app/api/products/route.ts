import { type NextRequest, NextResponse } from "next/server"
import { dbGetProducts, dbGetDistinctCategories, dbCreateProduct } from "@/lib/data"
import { ALL_PRODUCTS } from "@/lib/seed-products"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const distinct = searchParams.get("distinct")
  const category = searchParams.get("category")
  const q = searchParams.get("q")
  const minPrice = Number(searchParams.get("minPrice") || "0")
  const maxPrice = Number(searchParams.get("maxPrice") || "100000000")

  if (distinct === "category") {
    const cats = await dbGetDistinctCategories()
    return NextResponse.json(cats)
  }

  try {
    const list = await dbGetProducts({
      category,
      q,
      minPrice,
      maxPrice,
    })

    if (!Array.isArray(list) || list.length === 0) {
      // Map seed to Product shape expected by UI
      const fallback = ALL_PRODUCTS.map((p) => ({
        id: p.id,
        title: p.name,
        description: "",
        category: p.category,
        price: p.price,
        imageUrl: p.imageUrl,
      }))
      return NextResponse.json(fallback)
    }

    return NextResponse.json(list)
  } catch {
    const fallback = ALL_PRODUCTS.map((p) => ({
      id: p.id,
      title: p.name,
      description: "",
      category: p.category,
      price: p.price,
      imageUrl: p.imageUrl,
    }))
    return NextResponse.json(fallback)
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    // accept either "title" or "name"
    const title = (body.title ?? body.name ?? "").toString().trim()
    if (!title) return NextResponse.json({ error: "Title is required" }, { status: 400 })

    const priceNum = Number.parseFloat(String(body.price ?? 0))
    const price = Number.isFinite(priceNum) ? priceNum : 0

    const product = await dbCreateProduct({
      title,
      description: (body.description ?? "").toString(),
      category: (body.category ?? "Misc").toString(),
      price,
      imageUrl: typeof body.imageUrl === "string" ? body.imageUrl : undefined, // supports https:// or data:image/*
    })

    return NextResponse.json(product, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 })
  }
}
