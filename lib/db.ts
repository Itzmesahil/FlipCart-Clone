import mysql from "mysql2/promise"

declare global {
  // eslint-disable-next-line no-var
  var __mysql_pool: mysql.Pool | undefined
}

export function getDb() {
  if (!globalThis.__mysql_pool) {
    const {
      MYSQL_HOST,
      MYSQL_PORT,
      MYSQL_USER,
      MYSQL_PASSWORD,
      MYSQL_DATABASE,
      DATABASE_URL, // optional: mysql://user:pass@host:port/db
    } = process.env

    if (DATABASE_URL && DATABASE_URL.startsWith("mysql://")) {
      // If a connection string is provided, parse it
      const url = new URL(DATABASE_URL)
      globalThis.__mysql_pool = mysql.createPool({
        host: url.hostname,
        port: Number(url.port || 3306),
        user: decodeURIComponent(url.username),
        password: decodeURIComponent(url.password),
        database: url.pathname.replace(/^\//, ""),
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      })
    } else {
      globalThis.__mysql_pool = mysql.createPool({
        host: MYSQL_HOST,
        port: Number(MYSQL_PORT || 3306),
        user: MYSQL_USER,
        password: MYSQL_PASSWORD,
        database: MYSQL_DATABASE,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
      })
    }
  }
  return globalThis.__mysql_pool!
}

export async function query<T = any>(sql: string, params: any[] = []) {
  const pool = getDb()
  const [rows] = await pool.query(sql, params)
  return rows as T
}
