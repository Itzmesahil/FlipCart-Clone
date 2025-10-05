"use client"

import { useSearchParams } from "next/navigation"

export default function OrderSuccessPage() {
  const sp = useSearchParams()
  const orderId = sp.get("orderId") || ""
  const method = sp.get("method") || ""

  return (
    <main className="p-6 max-w-2xl mx-auto space-y-4">
      <h1 className="text-2xl font-semibold">Order Confirmed</h1>
      <div className="rounded-md border p-4 space-y-2">
        <p className="text-green-700 font-medium">Success! Your test order has been placed.</p>
        <p className="text-sm">
          Order ID: <span className="font-mono">{orderId || "N/A"}</span>
        </p>
        <p className="text-sm">
          Payment method: <span className="font-medium uppercase">{method}</span>
        </p>
        <p className="text-sm">This is testing, created for test. Thanks for testing in all payment options.</p>
        <a href="/" className="inline-block mt-2 text-primary underline">
          Continue shopping
        </a>
      </div>
    </main>
  )
}
