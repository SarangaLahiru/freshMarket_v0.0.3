import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const params = {
      category: searchParams.get("category") || undefined,
      search: searchParams.get("search") || undefined,
      featured: searchParams.get("featured") === "true",
      onSale: searchParams.get("onSale") === "true",
      limit: searchParams.get("limit") ? Number.parseInt(searchParams.get("limit")!) : undefined,
      offset: searchParams.get("offset") ? Number.parseInt(searchParams.get("offset")!) : undefined,
    }

    const result = await api.getProducts(params)

    return NextResponse.json({
      success: true,
      data: result,
      message: "Products retrieved successfully",
    })
  } catch (error) {
    console.error("Products API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch products",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
