import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required",
        },
        { status: 400 },
      )
    }

    const result = await api.login(email, password)

    if (result.success) {
      // In a real app, you'd set HTTP-only cookies here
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
        { status: 401 },
      )
    }
  } catch (error) {
    console.error("Login API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Login failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
