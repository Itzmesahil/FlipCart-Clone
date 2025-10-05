"use client"

import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function StatusPage() {
  const { data, error, isLoading } = useSWR("/api/health", fetcher, { revalidateOnFocus: false })

  return (
    <main className="min-h-dvh bg-background text-foreground p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-pretty">Application Status</h1>
          <p className="text-muted-foreground">Verify environment variables and database connectivity.</p>
        </header>

        <section className="rounded-lg border bg-card text-card-foreground p-4">
          {isLoading ? (
            <p>Checking health...</p>
          ) : error ? (
            <div className="space-y-2">
              <p className="font-medium">Health check failed</p>
              <pre className="text-sm overflow-auto p-2 rounded bg-muted">{String(error)}</pre>
              <p className="text-sm text-muted-foreground">
                Make sure environment variables are set in Project Settings.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <span
                  className={
                    data?.status === "ok"
                      ? "px-2 py-0.5 rounded bg-green-600/15 text-green-700 dark:text-green-400"
                      : "px-2 py-0.5 rounded bg-red-600/15 text-red-700 dark:text-red-400"
                  }
                >
                  {data?.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Database</span>
                <span className="px-2 py-0.5 rounded bg-muted">{data?.db ?? "unknown"}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">JWT Secret Set</span>
                <span className="px-2 py-0.5 rounded bg-muted">{data?.jwtSecretSet ? "yes" : "no"}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">JWT Secret Length</span>
                <span className="px-2 py-0.5 rounded bg-muted">{data?.jwtSecretLength ?? 0}</span>
              </div>

              {data?.message ? (
                <div className="pt-2">
                  <p className="text-sm font-medium">Message</p>
                  <pre className="text-xs overflow-auto p-2 rounded bg-muted">{data.message}</pre>
                </div>
              ) : null}
            </div>
          )}
        </section>

        <section className="text-sm text-muted-foreground">
          <p>
            If DB shows "connection-failed", confirm your MySQL host, port, user, password, and database name are
            correct in Project Settings. This runtime does not use .env files.
          </p>
        </section>
      </div>
    </main>
  )
}
