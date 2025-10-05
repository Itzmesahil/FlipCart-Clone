import ProductForm from "@/components/product-form"

export default function NewProductPage() {
  return (
    <main className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-semibold mb-4 text-balance">Create a new product</h1>
      <ProductForm />
    </main>
  )
}
