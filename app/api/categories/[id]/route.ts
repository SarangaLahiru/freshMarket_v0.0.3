import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const products = await api.getCategoryProducts(params.id)

    return NextResponse.json({
      success: true,
      data: products,
      message: `Products for category ${params.id} retrieved successfully`,
    })
  } catch (error) {
    console.error("Category products API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch category products",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
