"use client"

import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

export function ProductCard({ product }: { product: Product }) {
  const [adding, setAdding] = useState(false)
  return (
    <Card className="h-full">
      <CardHeader className="p-3">
        <CardTitle className="line-clamp-2 text-pretty text-sm">{product.title}</CardTitle>
      </CardHeader>
      <CardContent className="p-3">
        <img
          src={
            product.imageUrl && product.imageUrl.length > 0
              ? product.imageUrl
              : `/placeholder.svg?height=160&width=240&query=product%20image`
          }
          alt={product.title}
          width={240}
          height={160}
          loading="lazy"
          className="h-40 w-full rounded-md object-cover"
          decoding="async"
        />
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        <div className="mt-3 font-semibold">₹{product.price.toLocaleString()}</div>
      </CardContent>
      <CardFooter className="p-3">
        <Button
          disabled={adding}
          className="w-full"
          onClick={async () => {
            try {
              setAdding(true)
              await fetch("/api/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ productId: product.id, qty: 1 }),
              })
            } finally {
              setAdding(false)
            }
          }}
        >
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  )
}
