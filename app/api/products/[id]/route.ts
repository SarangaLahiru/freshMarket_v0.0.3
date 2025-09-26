import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const product = await api.getProduct(params.id)

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      data: product,
      message: "Product retrieved successfully",
    })
  } catch (error) {
    console.error("Product API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch product",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
