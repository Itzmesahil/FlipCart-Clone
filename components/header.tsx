"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import useSWR from "swr"
import { fetcher } from "@/lib/fetcher"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingCart, User } from "lucide-react"
import { useRouter } from "next/navigation"

type Me = { id: string; email: string } | null

export function Header() {
  const router = useRouter()
  const { data: me, mutate } = useSWR<Me>("/api/auth/me", fetcher)
  const [q, setQ] = useState("")

  useEffect(() => {
    // preload cart count
  }, [])

  return (
    <header className="w-full bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-semibold" aria-label="Flipkart Dashboard Home">
          Flipkart
        </Link>
        <div className="flex-1">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              router.push(`/?q=${encodeURIComponent(q)}`)
            }}
            className="flex items-center gap-2"
            role="search"
            aria-label="Site search"
          >
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search for products, brands and more"
              className="bg-background text-foreground"
            />
            <Button type="submit" variant="secondary">
              Search
            </Button>
          </form>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {me ? (
            <>
              <span className="hidden text-sm sm:inline">Hi, {me.email}</span>
              <Button asChild variant="secondary">
                <Link href="/orders">Orders</Link>
              </Button>
              <Button
                variant="outline"
                className="bg-background text-foreground"
                onClick={async () => {
                  await fetch("/api/auth/login", { method: "DELETE" })
                  await mutate()
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <Button asChild variant="secondary">
              <Link href="/login" aria-label="Login">
                <User className="mr-2 h-4 w-4" />
                Login
              </Link>
            </Button>
          )}
          <Button asChild variant="secondary">
            <Link href="/cart" aria-label="Cart">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Cart
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
