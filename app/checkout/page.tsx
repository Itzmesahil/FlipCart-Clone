"use client"

import { useState, useEffect } from "react"
import useSWR from "swr"
import { useRouter } from "next/navigation"
import type { PaymentMethod } from "@/lib/types"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function CheckoutPage() {
  const router = useRouter()
  const { data } = useSWR("/api/cart", fetcher)
  const items = (data?.items || []) as Array<{ productId: string; name?: string; price?: number; qty: number }>
  const [prices, setPrices] = useState<Record<string, number>>({})
  const [loadingPrices, setLoadingPrices] = useState(false)

  // load product prices to compute total reliably
  useEffect(() => {
    let active = true
    async function load() {
      setLoadingPrices(true)
      try {
        const res = await fetch("/api/products")
        const products = await res.json()
        if (!active) return
        const map: Record<string, number> = {}
        for (const it of items) {
          const p = products.find((p: any) => p.id === it.productId)
          map[it.productId] = p?.price ?? 0
        }
        setPrices(map)
      } finally {
        if (active) setLoadingPrices(false)
      }
    }
    if (items.length) load()
    return () => {
      active = false
    }
  }, [items])

  const total = items.reduce((s, it) => s + (prices[it.productId] || 0) * it.qty, 0)
  const [method, setMethod] = useState<PaymentMethod>("cod")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!items.length) router.replace("/cart")
  }, [items.length, router])

  async function placeOrder() {
    setSubmitting(true)
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, total, paymentMethod: method, test: true }),
      })
      const json = await res.json()
      // clear cart handled by API, just navigate
      router.replace(`/orders/success?orderId=${encodeURIComponent(json?.id || "")}&method=${method}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Payment</h1>
      <div className="space-y-3">
        {[
          { key: "netbanking", label: "Net Banking" },
          { key: "cod", label: "Cash on Delivery (COD)" },
          { key: "credit", label: "Credit Card" },
          { key: "debit", label: "Debit Card" },
          { key: "upi", label: "UPI" },
        ].map((opt) => (
          <label key={opt.key} className="flex items-center gap-3 border rounded-md p-3">
            <input
              type="radio"
              name="payment"
              value={opt.key}
              checked={method === (opt.key as PaymentMethod)}
              onChange={() => setMethod(opt.key as PaymentMethod)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      <div className="flex items-center justify-between border rounded-md p-4" aria-live="polite">
        <div className="text-lg">To pay</div>
        <div className="text-xl font-bold">₹{(loadingPrices ? 0 : total).toLocaleString("en-IN")}</div>
      </div>
      <button
        className="w-full rounded-md bg-primary text-primary-foreground py-2 disabled:opacity-50"
        onClick={placeOrder}
        disabled={submitting || loadingPrices || items.length === 0}
      >
        {submitting ? "Placing order..." : "Confirm and Place Order"}
      </button>
      <p className="text-xs text-muted-foreground">This is a test flow. No payment will be charged.</p>
    </main>
  )
}
