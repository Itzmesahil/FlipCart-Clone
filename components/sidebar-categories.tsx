"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function SidebarCategories({
  categories,
  current,
  onChange,
}: {
  categories: string[]
  current: string
  onChange: (c: string) => void
}) {
  return (
    <nav aria-label="Categories" className="border-b p-4">
      <ul className="flex flex-wrap gap-2 md:block md:space-y-2">
        {categories.map((c) => (
          <li key={c}>
            <Button
              variant={current === c ? "default" : "outline"}
              className={cn("w-full justify-start")}
              onClick={() => onChange(c)}
              aria-current={current === c ? "page" : undefined}
            >
              {c}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
