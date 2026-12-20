// In-route admin guard for app/api/admin/** handlers.
//
// proxy.ts already checks the token and admin role before these routes run.
// This helper repeats the same check inside each handler so the admin APIs
// stay protected even if the proxy matcher is ever changed or bypassed —
// two layers instead of a single point of failure.
//
// Usage at the top of an admin handler:
//   const denied = await requireAdmin(request)
//   if (denied) return denied
//
// Returns null when the caller is a valid admin, otherwise the error
// response to return (same messages/statuses as proxy.ts).
import { NextResponse, type NextRequest } from "next/server"
import { cookies } from "next/headers"
import { verifyToken } from "@/lib/auth/jwt"

export async function requireAdmin(request?: NextRequest): Promise<NextResponse | null> {
  const cookieStore = await cookies()
  const token =
    cookieStore.get("auth-token")?.value ||
    request?.headers.get("authorization")?.replace("Bearer ", "")

  if (!token) {
    return NextResponse.json({ success: false, message: "Authentication required" }, { status: 401 })
  }

  const payload = verifyToken(token)
  if (!payload) {
    return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 })
  }

  if (payload.role !== "admin") {
    return NextResponse.json({ success: false, message: "Admin access required" }, { status: 403 })
  }

  return null
}
