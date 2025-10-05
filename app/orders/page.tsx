"use client"

import useSWR from "swr"
import { fetcher } from "@/lib/fetcher"
import type { Order, Product } from "@/lib/types"

export default function OrdersPage() {
  const { data: products } = useSWR<Product[]>("/api/products", fetcher)
  const { data: orders } = useSWR<Order[]>("/api/orders", fetcher)

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-pretty text-2xl font-semibold">Your Orders</h1>
      <div className="mt-6 space-y-4">
        {(orders || []).length === 0 && (
          <div className="rounded-lg border bg-card p-6 text-center text-muted-foreground">
            You haven&apos;t placed any orders yet.
          </div>
        )}
        {(orders || []).map((o) => (
          <div key={o.id} className="rounded-lg border bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Order ID: {o.id}</div>
              <div className="text-sm">{new Date(o.createdAt).toLocaleString()}</div>
            </div>
            <div className="mt-3 space-y-2">
              {o.items.map((it, idx) => {
                const p = products?.find((x) => x.id === it.productId)
                return (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div>{p?.title}</div>
                    <div>Qty: {it.qty}</div>
                    <div>₹{(it.price * it.qty).toLocaleString()}</div>
                  </div>
                )
              })}
            </div>
            <div className="mt-3 flex items-center justify-between border-t pt-3">
              <div className="text-sm text-muted-foreground">Total</div>
              <div className="text-base font-semibold">₹{o.total.toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
