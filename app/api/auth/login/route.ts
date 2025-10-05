import { type NextRequest, NextResponse } from "next/server"
import { dbFindUserByEmail, hashPassword } from "@/lib/data"
import { signAuthToken } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}))
  if (!email || !password) return NextResponse.json({ message: "Email and password required" }, { status: 400 })
  const user = await dbFindUserByEmail(email)
  if (!user || user.passwordHash !== hashPassword(password)) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 })
  }
  const jwt = await signAuthToken({ uid: user.id, email: user.email })
  const res = NextResponse.json({ id: user.id, email: user.email })
  res.cookies.set("auth", jwt, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set("auth", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 })
  return res
}
