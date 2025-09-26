import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest) {
  try {
    const offers = await api.getActiveOffers()

    return NextResponse.json({
      success: true,
      data: offers,
      message: "Active offers retrieved successfully",
    })
  } catch (error) {
    console.error("Offers API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch offers",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
