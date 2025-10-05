export default function ApiDocsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-pretty text-2xl font-semibold">API Documentation</h1>
      <p className="mt-2 text-muted-foreground">
        This app exposes a REST API compatible with a future Spring Boot backend.
      </p>
      <ul className="mt-6 list-disc space-y-2 pl-6">
        <li>
          OpenAPI JSON:{" "}
          <a className="text-primary underline" href="/api/openapi" target="_blank" rel="noreferrer">
            /api/openapi
          </a>
        </li>
        <li>Products: GET /api/products</li>
        <li>Auth: POST /api/auth/register, POST /api/auth/login, DELETE /api/auth/login, GET /api/auth/me</li>
        <li>Cart: GET/POST/PATCH/DELETE /api/cart</li>
        <li>Orders: GET/POST /api/orders</li>
      </ul>
    </main>
  )
}
