import { NextResponse } from "next/server";

// Keep-alive and Render health check. Deliberately never touches the database, so pinging it
// keeps the web server awake while Neon can still scale to zero and save its free compute hours.
// (/api/health checks the database too; use that one to diagnose, not to keep the site awake.)
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}

export const HEAD = GET;
