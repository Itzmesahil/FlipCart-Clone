import { NextResponse } from "next/server"

export async function GET() {
  // Minimal OpenAPI spec for available endpoints
  const spec = {
    openapi: "3.0.3",
    info: { title: "Flipkart Dashboard API", version: "1.0.0" },
    paths: {
      "/api/products": {
        get: {
          summary: "List products",
          parameters: [
            { name: "category", in: "query", schema: { type: "string" } },
            { name: "q", in: "query", schema: { type: "string" } },
            { name: "minPrice", in: "query", schema: { type: "number" } },
            { name: "maxPrice", in: "query", schema: { type: "number" } },
            { name: "distinct", in: "query", schema: { type: "string", enum: ["category"] } },
          ],
          responses: { "200": { description: "OK" } },
        },
      },
      "/api/auth/register": { post: { summary: "Register", responses: { "200": { description: "OK" } } } },
      "/api/auth/login": {
        post: { summary: "Login", responses: { "200": { description: "OK" } } },
        delete: { summary: "Logout", responses: { "200": { description: "OK" } } },
      },
      "/api/auth/me": { get: { summary: "Current user", responses: { "200": { description: "OK" } } } },
      "/api/cart": {
        get: { summary: "Get cart", responses: { "200": { description: "OK" } } },
        post: { summary: "Add to cart", responses: { "200": { description: "OK" } } },
        patch: { summary: "Update cart item", responses: { "200": { description: "OK" } } },
        delete: { summary: "Remove cart item", responses: { "200": { description: "OK" } } },
      },
      "/api/orders": {
        get: { summary: "List orders", responses: { "200": { description: "OK" } } },
        post: { summary: "Place order", responses: { "200": { description: "OK" } } },
      },
    },
  }
  return NextResponse.json(spec)
}
