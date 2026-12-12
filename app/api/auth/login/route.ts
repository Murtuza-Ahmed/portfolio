import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import connectDB from "@/lib/database/connection"
import User from "@/models/User"
import { comparePassword } from "@/lib/auth/password"
import { generateToken } from "@/lib/auth/jwt"
import { loginSchema } from "@/lib/validations/schemas"
import { createSuccessResponse, createErrorResponse, getErrorMessage, HTTP_STATUS } from "@/lib/utils/api"
import { rateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/utils/rate-limit"

const COOKIE_MAX_AGE_SECONDS = 7 * 24 * 60 * 60 // 7 days

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const limit = rateLimit(`auth:login:${ip}`, 10, 60 * 1000)
  if (!limit.allowed) {
    return rateLimitExceededResponse(limit.retryAfterMs)
  }

  try {
    await connectDB()

    const body = await request.json()

    // Validate request body
    let credentials: { email: string; password: string }
    try {
      credentials = await loginSchema.validate(body, { stripUnknown: true })
    } catch (validationError) {
      return NextResponse.json(createErrorResponse("Validation failed", getErrorMessage(validationError)), {
        status: HTTP_STATUS.BAD_REQUEST,
      })
    }

    const { email, password } = credentials

    // Find user with password field included
    const user = await User.findOne({ email }).select("+password")
    if (!user) {
      return NextResponse.json(createErrorResponse("Invalid email or password"), { status: HTTP_STATUS.UNAUTHORIZED })
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password)
    if (!isPasswordValid) {
      return NextResponse.json(createErrorResponse("Invalid email or password"), { status: HTTP_STATUS.UNAUTHORIZED })
    }

    // Generate JWT token
    const token = generateToken({
      _id: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    // Set HTTP-only cookie
    const cookieStore = await cookies()
    cookieStore.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE_SECONDS,
      path: "/",
    })

    // Remove password from response
    const userResponse = user.toObject()
    delete userResponse.password

    return NextResponse.json(
      createSuccessResponse(
        {
          user: userResponse,
          token,
        },
        "Login successful",
      ),
      { status: HTTP_STATUS.OK },
    )
  } catch {
    return NextResponse.json(createErrorResponse("Internal server error"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    })
  }
}
