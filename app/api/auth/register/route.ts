import { type NextRequest, NextResponse } from "next/server"
import { dbCreateUser, dbFindUserByEmail, hashPassword } from "@/lib/data"
import { signAuthToken } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}))
  if (!email || !password) {
    return NextResponse.json({ message: "Email and password required" }, { status: 400 })
  }
  const existing = await dbFindUserByEmail(email)
  if (existing) return NextResponse.json({ message: "User already exists" }, { status: 400 })
  // ensure we keep consistent hashing behavior
  const hashedPassword = await hashPassword(password)
  const user = await dbCreateUser(email, hashedPassword)
  const jwt = await signAuthToken({ uid: user.id, email: user.email })
  const res = NextResponse.json({ id: user.id, email: user.email })
  res.cookies.set("auth", jwt, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 })
  return res
}
