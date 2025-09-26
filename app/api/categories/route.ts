import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest) {
  try {
    const categories = await api.getCategories()

    return NextResponse.json({
      success: true,
      data: categories,
      message: "Categories retrieved successfully",
    })
  } catch (error) {
    console.error("Categories API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch categories",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
