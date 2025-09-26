import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, phone } = body

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required",
        },
        { status: 400 },
      )
    }

    const result = await api.sendOTP(email, phone)

    return NextResponse.json({
      success: result.success,
      data: result.otpId ? { otpId: result.otpId } : undefined,
      message: result.message,
    })
  } catch (error) {
    console.error("Send OTP API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to send OTP",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
