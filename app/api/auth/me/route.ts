import { type NextRequest, NextResponse } from "next/server"
import { verifyAuthToken } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth")?.value
  if (!token) return NextResponse.json(null)
  try {
    const payload = await verifyAuthToken(token)
    return NextResponse.json({ id: payload.uid, email: payload.email })
  } catch {
    return NextResponse.json(null)
  }
}
