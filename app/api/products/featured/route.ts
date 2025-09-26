import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest) {
  try {
    const products = await api.getFeaturedProducts()

    return NextResponse.json({
      success: true,
      data: products,
      message: "Featured products retrieved successfully",
    })
  } catch (error) {
    console.error("Featured products API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch featured products",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
