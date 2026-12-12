import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/database/connection"
import ContactMessage from "@/models/ContactMessage"
import { contactSchema } from "@/lib/validations/schemas"
import { createSuccessResponse, createErrorResponse, getErrorMessage, HTTP_STATUS } from "@/lib/utils/api"
import { rateLimit, getClientIp, rateLimitExceededResponse } from "@/lib/utils/rate-limit"
import { sendContactNotification } from "@/lib/notifications/contact-email"

// POST /api/contact - Submit a contact form message (public, rate-limited)
export async function POST(request: NextRequest) {
  const ip = getClientIp(request)
  const limit = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)
  if (!limit.allowed) {
    return rateLimitExceededResponse(limit.retryAfterMs)
  }

  try {
    await connectDB()

    const body = await request.json()

    // Validate request body
    let input: { name: string; email: string; subject: string; message: string }
    try {
      input = await contactSchema.validate(body, { stripUnknown: true })
    } catch (validationError) {
      return NextResponse.json(createErrorResponse("Validation failed", getErrorMessage(validationError)), {
        status: HTTP_STATUS.BAD_REQUEST,
      })
    }

    // Persist the message so it appears in the admin panel
    const saved = await ContactMessage.create({
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
      status: "unread",
    })

    // Fire-and-forget email notification to the owner. Never blocks or fails
    // the contact request — sendContactNotification swallows its own errors.
    void sendContactNotification({
      name: input.name,
      email: input.email,
      subject: input.subject,
      message: input.message,
    }).catch((error) => console.error("Contact notification error:", error))

    return NextResponse.json(
      createSuccessResponse(
        {
          id: saved._id,
          name: saved.name,
          email: saved.email,
          subject: saved.subject,
          createdAt: saved.createdAt,
        },
        "Message sent successfully",
      ),
      { status: HTTP_STATUS.CREATED },
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(createErrorResponse("Failed to send message"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    })
  }
}
