"use client"

import useSWR from "swr"
import { useMemo, useState } from "react"
import type { Product } from "@/lib/types"
import { fetcher } from "@/lib/fetcher"
import { Header } from "@/components/header"
import { SidebarCategories } from "@/components/sidebar-categories"
import { ProductCard } from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const { data: products } = useSWR<Product[]>("/api/products", fetcher)
  const { data: categories } = useSWR<string[]>("/api/products?distinct=category", fetcher)
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [query, setQuery] = useState("")
  const [priceRange, setPriceRange] = useState<number[]>([0, 50000])

  const filtered = useMemo(() => {
    if (!products) return []
    return products.filter((p) => {
      const inCategory = selectedCategory === "All" || p.category === selectedCategory
      const inQuery =
        query.trim().length === 0 ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      const inPrice = p.price >= priceRange[0] && p.price <= priceRange[1]
      return inCategory && inQuery && inPrice
    })
  }, [products, selectedCategory, query, priceRange])

  return (
    <main className="min-h-dvh">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
          <aside className="rounded-lg border bg-card">
            <SidebarCategories
              categories={["All", ...(categories || [])]}
              current={selectedCategory}
              onChange={setSelectedCategory}
            />
            <div className="px-4 pb-4">
              <Label htmlFor="q" className="mb-2 block">
                Search
              </Label>
              <Input
                id="q"
                value={query}
                placeholder="Search for products"
                onChange={(e) => setQuery(e.target.value)}
                className="bg-background"
              />
              <div className="mt-4">
                <Label className="mb-2 block">Price range</Label>
                <Slider value={priceRange} onValueChange={setPriceRange} min={0} max={50000} step={500} />
                <div className="mt-2 text-sm text-muted-foreground">
                  ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
                </div>
              </div>
            </div>
          </aside>

          <div className="space-y-4">
            <div className={cn("rounded-lg border bg-card px-4 py-3")}>
              <h2 className="text-balance text-lg font-semibold">Products</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full rounded-lg border bg-card p-8 text-center text-muted-foreground">
                  No products match your filters.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
