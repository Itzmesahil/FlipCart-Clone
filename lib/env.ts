export const env = {
  JWT_SECRET: process.env.JWT_SECRET,
  MYSQL_HOST: process.env.MYSQL_HOST,
  MYSQL_PORT: process.env.MYSQL_PORT || "3306",
  MYSQL_USER: process.env.MYSQL_USER,
  MYSQL_PASSWORD: process.env.MYSQL_PASSWORD,
  MYSQL_DATABASE: process.env.MYSQL_DATABASE,
}

export function requireEnv() {
  const missing: string[] = []
  for (const [key, val] of Object.entries(env)) {
    if (!val) missing.push(key)
  }
  if (missing.length) {
    throw new Error(
      `Missing environment variables: ${missing.join(", ")}. ` +
        "Set them in Project Settings > Environment Variables (Next.js does not support .env files).",
    )
  }
  return env
}
