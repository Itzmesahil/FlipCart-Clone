import { query } from "@/lib/db"

export async function GET() {
  try {
    const rows = await query<{ ok: number }[]>("SELECT 1 as ok")
    return Response.json({
      status: "ok",
      db: rows?.[0]?.ok === 1 ? "connected" : "unknown",
      jwtSecretSet: Boolean(process.env.JWT_SECRET),
      jwtSecretLength: process.env.JWT_SECRET?.length ?? 0,
      note: "JWT secret length is provided for verification; the value is never exposed.",
    })
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        status: "error",
        db: "connection-failed",
        message: error?.message || "Unknown error",
      }),
      { status: 500 },
    )
  }
}
