import { type NextRequest, NextResponse } from "next/server"
import { api } from "@/lib/server"

export async function GET(request: NextRequest) {
  try {
    const cartItems = await api.getCart()

    return NextResponse.json({
      success: true,
      data: cartItems,
      message: "Cart retrieved successfully",
    })
  } catch (error) {
    console.error("Get cart API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch cart",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, quantity } = body

    if (!productId || !quantity) {
      return NextResponse.json(
        {
          success: false,
          message: "Product ID and quantity are required",
        },
        { status: 400 },
      )
    }

    const cartItem = await api.addToCart(productId, quantity)

    return NextResponse.json({
      success: true,
      data: cartItem,
      message: "Item added to cart successfully",
    })
  } catch (error) {
    console.error("Add to cart API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to add item to cart",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { itemId, quantity } = body

    if (!itemId || quantity === undefined) {
      return NextResponse.json(
        {
          success: false,
          message: "Item ID and quantity are required",
        },
        { status: 400 },
      )
    }

    const cartItem = await api.updateCartItem(itemId, quantity)

    return NextResponse.json({
      success: true,
      data: cartItem,
      message: "Cart item updated successfully",
    })
  } catch (error) {
    console.error("Update cart API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update cart item",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const itemId = searchParams.get("itemId")

    if (!itemId) {
      return NextResponse.json(
        {
          success: false,
          message: "Item ID is required",
        },
        { status: 400 },
      )
    }

    await api.removeFromCart(itemId)

    return NextResponse.json({
      success: true,
      message: "Item removed from cart successfully",
    })
  } catch (error) {
    console.error("Remove from cart API error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to remove item from cart",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
