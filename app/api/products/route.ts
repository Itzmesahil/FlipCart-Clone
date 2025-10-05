import { type NextRequest, NextResponse } from "next/server"
import { dbGetProducts, dbGetDistinctCategories } from "@/lib/data"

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

  const list = await dbGetProducts({
    category,
    q,
    minPrice,
    maxPrice,
  })

  return NextResponse.json(list)
}
