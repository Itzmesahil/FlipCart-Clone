// JWT helpers with cookie utilities

import { SignJWT, jwtVerify } from "jose"

const secret = new TextEncoder().encode(process.env.JWT_SECRET || "weak_dev_secret")
const iss = "flipkart-dashboard"
const aud = "flipkart-users"

export type AuthTokenPayload = {
  uid: string
  email: string
}

export async function signAuthToken(payload: AuthTokenPayload) {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setIssuer(iss)
    .setAudience(aud)
    .setExpirationTime("7d")
    .sign(secret)
  return token
}

export async function verifyAuthToken(token: string) {
  const { payload } = await jwtVerify<AuthTokenPayload>(token, secret, {
    issuer: iss,
    audience: aud,
  })
  return payload
}
