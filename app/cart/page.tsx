"use client"

import useSWR from "swr"
import { fetcher } from "@/lib/fetcher"
import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type CartState = { items: Array<{ productId: string; qty: number }> }

export default function CartPage() {
  const { data: products } = useSWR<Product[]>("/api/products", fetcher)
  const { data: cart, mutate } = useSWR<CartState>("/api/cart", fetcher)

  const items = (cart?.items || []).map((it) => ({
    ...it,
    product: products?.find((p) => p.id === it.productId),
  }))

  const total = items.reduce((sum, it) => sum + (it.product?.price || 0) * it.qty, 0)

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-pretty text-2xl font-semibold">Your Cart</h1>
      <div className="mt-6 space-y-4">
        {items.length === 0 && (
          <div className="rounded-lg border bg-card p-6 text-center text-muted-foreground">Cart is empty</div>
        )}
        {items.map((it) => (
          <div key={it.productId} className="flex items-center justify-between rounded-lg border bg-card p-4">
            <div className="flex items-center gap-4">
              <img
                src={
                  it.product?.imageUrl && it.product.imageUrl.length > 0
                    ? it.product.imageUrl
                    : `/placeholder.svg?height=80&width=80&query=cart%20item`
                }
                alt={it.product?.title || "Product"}
                width={80}
                height={80}
                loading="lazy"
                className="h-20 w-20 rounded object-cover"
              />
              <div>
                <div className="font-medium">{it.product?.title}</div>
                <div className="text-sm text-muted-foreground">Qty: {it.qty}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="font-semibold">₹{((it.product?.price || 0) * it.qty).toLocaleString()}</div>
              <Button
                variant="outline"
                onClick={async () => {
                  await fetch("/api/cart", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ productId: it.productId, qty: Math.max(1, it.qty - 1) }),
                  })
                  mutate()
                }}
              >
                -1
              </Button>
              <Button
                variant="outline"
                onClick={async () => {
                  await fetch("/api/cart", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ productId: it.productId, qty: it.qty + 1 }),
                  })
                  mutate()
                }}
              >
                +1
              </Button>
              <Button
                variant="destructive"
                onClick={async () => {
                  await fetch("/api/cart", {
                    method: "DELETE",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ productId: it.productId }),
                  })
                  mutate()
                }}
              >
                Remove
              </Button>
            </div>
          </div>
        ))}
        {items.length > 0 && (
          <div className="flex items-center justify-between rounded-lg border bg-card p-4">
            <div className="text-sm text-muted-foreground">Total</div>
            <div className="text-lg font-semibold">₹{total.toLocaleString()}</div>
          </div>
        )}
        {items.length > 0 && (
          <Link href="/checkout" className="w-full">
            <Button className="w-full">Proceed to Checkout</Button>
          </Link>
        )}
      </div>
    </main>
  )
}
