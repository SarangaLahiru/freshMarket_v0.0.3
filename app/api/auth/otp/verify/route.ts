import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { otpId, otp } = body

    if (!otpId || !otp) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP ID and OTP code are required",
        },
        { status: 400 },
      )
    }

    const result = await api.verifyOTP(otpId, otp)

    if (result.success) {
      return NextResponse.json({
        success: true,
        data: {
          user: result.user,
          token: result.token,
        },
        message: result.message,
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          message: result.message,
        },
        { status: 400 },
      )
    }
  } catch (error) {
    console.error("Verify OTP API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "OTP verification failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
