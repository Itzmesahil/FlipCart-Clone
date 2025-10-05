"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"

type FormState = {
  title: string
  price: string
  description: string
  category: string
  imageUrl: string // can hold a remote URL or a data URL
}

export default function ProductForm() {
  const router = useRouter()
  const [form, setForm] = useState<FormState>({
    title: "",
    price: "",
    description: "",
    category: "Mobiles",
    imageUrl: "",
  })
  const [filePreview, setFilePreview] = useState<string>("")

  const onChange = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }))
  }

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result as string
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }))
      setFilePreview(dataUrl)
    }
    reader.readAsDataURL(f)
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const price = Number.parseFloat(form.price)
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category.trim() || "Misc",
      price: Number.isFinite(price) ? price : 0,
      imageUrl: form.imageUrl || "",
    }

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      router.push("/")
      router.refresh()
    } else {
      const j = await res.json().catch(() => ({}))
      alert(j?.error || "Failed to create product")
    }
  }

  const previewSrc = filePreview || form.imageUrl || "/new-product-launch.png"

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-4">
      <div className="grid gap-2">
        <label className="text-sm font-medium">Title</label>
        <input className="border rounded-md px-3 py-2" value={form.title} onChange={onChange("title")} required />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Price</label>
        <input
          type="number"
          step="0.01"
          className="border rounded-md px-3 py-2"
          value={form.price}
          onChange={onChange("price")}
          required
        />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Category</label>
        <input className="border rounded-md px-3 py-2" value={form.category} onChange={onChange("category")} />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Description</label>
        <textarea
          className="border rounded-md px-3 py-2"
          value={form.description}
          onChange={onChange("description")}
          rows={3}
        />
      </div>

      <div className="grid gap-2">
        <label className="text-sm font-medium">Image URL (optional)</label>
        <input
          className="border rounded-md px-3 py-2"
          placeholder="https://example.com/product.jpg"
          value={form.imageUrl}
          onChange={onChange("imageUrl")}
        />
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-medium">Or upload a file</label>
        <input type="file" accept="image/*" onChange={onFile} />
        <div className="mt-2 h-40 w-60 overflow-hidden rounded-md bg-muted">
          <img src={previewSrc || "/placeholder.svg"} alt="Preview" className="h-full w-full object-cover" />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        Create Product
      </button>
    </form>
  )
}
