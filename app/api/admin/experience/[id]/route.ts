import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/database/connection"
import Experience from "@/models/Experience"
import { experienceSchema } from "@/lib/validations/schemas"
import { createSuccessResponse, createErrorResponse, getErrorMessage, isValidObjectId, HTTP_STATUS } from "@/lib/utils/api"
import { requireAdmin } from "@/lib/auth/require-admin"

export async function GET(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request)
  if (denied) return denied
  const params = await props.params;
  try {
    await connectDB()

    if (!isValidObjectId(params.id)) {
      return NextResponse.json(createErrorResponse("Invalid experience ID"), { status: HTTP_STATUS.BAD_REQUEST })
    }

    const experience = await Experience.findById(params.id)
    if (!experience) {
      return NextResponse.json(createErrorResponse("Experience not found"), { status: HTTP_STATUS.NOT_FOUND })
    }

    return NextResponse.json(createSuccessResponse(experience, "Experience retrieved successfully"), {
      status: HTTP_STATUS.OK,
    })
  } catch (error) {
    console.error("Get experience error:", error)
    return NextResponse.json(createErrorResponse("Failed to retrieve experience"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    })
  }
}

export async function PUT(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request)
  if (denied) return denied
  const params = await props.params;
  try {
    await connectDB()

    if (!isValidObjectId(params.id)) {
      return NextResponse.json(createErrorResponse("Invalid experience ID"), { status: HTTP_STATUS.BAD_REQUEST })
    }

    const body = await request.json()

    // Validate request body (strip unknown fields to prevent mass assignment)
    let experienceData: Record<string, unknown>
    try {
      experienceData = (await experienceSchema.validate(body, { stripUnknown: true })) as Record<string, unknown>
    } catch (validationError) {
      return NextResponse.json(createErrorResponse("Validation failed", getErrorMessage(validationError)), {
        status: HTTP_STATUS.BAD_REQUEST,
      })
    }

    const experience = await Experience.findByIdAndUpdate(params.id, experienceData, { new: true, runValidators: true })
    if (!experience) {
      return NextResponse.json(createErrorResponse("Experience not found"), { status: HTTP_STATUS.NOT_FOUND })
    }

    return NextResponse.json(createSuccessResponse(experience, "Experience updated successfully"), {
      status: HTTP_STATUS.OK,
    })
  } catch (error) {
    console.error("Update experience error:", error)
    return NextResponse.json(createErrorResponse("Failed to update experience"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    })
  }
}

export async function DELETE(request: NextRequest, props: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin(request)
  if (denied) return denied
  const params = await props.params;
  try {
    await connectDB()

    if (!isValidObjectId(params.id)) {
      return NextResponse.json(createErrorResponse("Invalid experience ID"), { status: HTTP_STATUS.BAD_REQUEST })
    }

    const experience = await Experience.findByIdAndDelete(params.id)
    if (!experience) {
      return NextResponse.json(createErrorResponse("Experience not found"), { status: HTTP_STATUS.NOT_FOUND })
    }

    return NextResponse.json(createSuccessResponse(null, "Experience deleted successfully"), { status: HTTP_STATUS.OK })
  } catch (error) {
    console.error("Delete experience error:", error)
    return NextResponse.json(createErrorResponse("Failed to delete experience"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    })
  }
}
