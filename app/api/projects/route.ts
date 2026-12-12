export const dynamic = "force-dynamic";

import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/database/connection"
import Project from "@/models/Project"
import { paginationSchema, filterSchema } from "@/lib/validations/schemas"
import {
  createErrorResponse,
  getErrorMessage,
  createPaginatedResponse,
  buildSortQuery,
  buildFilterQuery,
  HTTP_STATUS,
} from "@/lib/utils/api"
import type { FilterParams } from "@/lib/types/api"

const PROJECT_SORT_FIELDS = ["createdAt", "updatedAt", "title", "status", "featured"]

// GET /api/projects - Get public projects with pagination and filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = request.nextUrl
    const queryParams = Object.fromEntries(searchParams.entries())

    // Validate pagination and filter parameters
    let page: number, limit: number, sortBy: string | undefined, sortOrder: "asc" | "desc", filters: FilterParams
    try {
      const pagination = await paginationSchema.validate(queryParams)
      page = pagination.page
      limit = pagination.limit
      sortBy = pagination.sortBy
      sortOrder = pagination.sortOrder === "asc" ? "asc" : "desc"
      filters = await filterSchema.validate(queryParams)
    } catch (validationError) {
      return NextResponse.json(createErrorResponse("Validation failed", getErrorMessage(validationError)), {
        status: HTTP_STATUS.BAD_REQUEST,
      })
    }

    // Build query - show active and completed projects publicly
    // (archived projects stay hidden)
    const filterQuery = {
      ...buildFilterQuery(filters),
      status: { $in: ["active", "completed"] },
    }
    const sortQuery = buildSortQuery(sortBy, sortOrder, PROJECT_SORT_FIELDS, "featured") // Default sort by featured

    // Execute queries
    const [projects, totalProjects] = await Promise.all([
      Project.find(filterQuery)
        .sort(sortQuery)
        .skip((page - 1) * limit)
        .limit(limit),
      Project.countDocuments(filterQuery),
    ])

    return NextResponse.json(
      createPaginatedResponse(projects, totalProjects, page, limit, "Projects retrieved successfully"),
      {
        status: HTTP_STATUS.OK,
      },
    )
  } catch (error) {
    console.error("Get public projects error:", error)
    return NextResponse.json(createErrorResponse("Failed to retrieve projects"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    })
  }
}
