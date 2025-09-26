import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest) {
  try {
    const products = await api.getFlashSaleProducts()

    return NextResponse.json({
      success: true,
      data: products,
      message: "Flash sale products retrieved successfully",
    })
  } catch (error) {
    console.error("Flash sale products API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch flash sale products",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
