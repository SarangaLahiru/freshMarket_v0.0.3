"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Star, Plus, ShoppingCart, Zap, Tag } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import type { ProductWithOffer } from "@/lib/server"

interface ProductCardProps extends Partial<ProductWithOffer> {
  id: string
  name: string
  price: number
  original_price?: number
  rating: number
  reviewCount: number
  image: string
  category: string 
  is_on_sale?: boolean
  is_featured?: boolean
  className?: string
  stock_count?: number
  final_price?:number
  unit?: string
}

export function ProductCard({
  id,
  name,
  price,
  original_price,
  rating,
  reviewCount,
  image,
  category,
  is_on_sale,
  is_featured,
  className,
  offer,
  final_price,
  savings,
  stock_count,
  unit,
}: ProductCardProps) {
  const { isAuthenticated, showLoginModal } = useAuth()
  const { addToCart, isLoading } = useCart()

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!isAuthenticated) {
      showLoginModal()
      return
    }

    await addToCart(id, 1)
  }

  const displayPrice = final_price || price
  const discountPercentage = original_price ? Math.round(((original_price - displayPrice) / original_price) * 100) : 0
  const isLowStock = stock_count && stock_count < 10
  const categoryName = typeof category === "string" ? category : category?.name ?? "Misc";
  return (
    <div className="h-full group">
      <Card
        className={`group relative overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 border-border/50 bg-white hover:-translate-y-1 hover:scale-[1.02] ${className}`}
      >
        <Link href={`/product/${id}`} className="flex flex-col h-full">
          <div className="relative aspect-square overflow-hidden">
            <div className="relative h-full w-full">
              <Image
                src={image || "/placeholder.svg"}
                alt={name}
                fill
                className="object-cover transition-all duration-300 group-hover:brightness-110 group-hover:scale-105"
              />
            </div>

            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {offer && (
                <div className="animate-in slide-in-from-left-2 duration-300 delay-100">
                  <Badge className="bg-primary text-primary-foreground font-semibold shadow-lg hover:scale-110 transition-transform">
                    <Tag className="h-3 w-3 mr-1" />
                    {offer.type === "percentage" ? `${offer.value}% OFF` : `$${offer.value} OFF`}
                  </Badge>
                </div>
              )}
              {is_on_sale && !offer && (
                <div className="animate-in slide-in-from-left-2 duration-300 delay-100">
                  <Badge className="bg-destructive text-destructive-foreground font-semibold shadow-lg hover:scale-110 transition-transform">
                    <Zap className="h-3 w-3 mr-1" />
                    Sale
                  </Badge>
                </div>
              )}
            </div>

            <div className="absolute top-3 right-3 flex flex-col gap-2">
              {is_featured && (
                <div className="animate-in slide-in-from-right-2 duration-300 delay-200">
                  <Badge className="bg-accent text-accent-foreground font-semibold shadow-lg hover:scale-110 transition-transform">
                    ⭐ Featured
                  </Badge>
                </div>
              )}
              {discountPercentage > 0 && (
                <div className="animate-in slide-in-from-right-2 duration-300 delay-300">
                  <Badge
                    variant="secondary"
                    className="bg-secondary/90 text-secondary-foreground font-bold hover:scale-110 transition-transform"
                  >
                    -{discountPercentage}%
                  </Badge>
                </div>
              )}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <Button
                size="sm"
                className="bg-primary/90 hover:bg-primary text-primary-foreground shadow-lg backdrop-blur-sm hover:scale-110 transition-all"
                onClick={handleAddToCart}
                disabled={isLoading}
              >
                <ShoppingCart className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="p-4 flex flex-col flex-1">
            <div className="mb-3">
              <Badge
                variant="outline"
                className="text-xs font-medium border-primary/30 text-primary hover:bg-primary/10 transition-colors"
              >
                {/* {category.charAt(0).toUpperCase() + category.slice(1)} */}
              </Badge>
            </div>

            <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors text-balance leading-tight">
              {name}
            </h3>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 transition-colors ${
                      i < Math.floor(rating) ? "fill-primary text-primary" : "text-muted-foreground/40"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground font-medium">
                {rating.toFixed(1)} ({reviewCount})
              </span>
            </div>

            <div className="flex flex-col gap-2 mt-auto">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-primary">${displayPrice.toFixed(2)}</span>
                    {original_price && original_price !== displayPrice && (
                      <span className="text-sm text-muted-foreground line-through">${original_price.toFixed(2)}</span>
                    )}
                  </div>
                  {unit && <span className="text-xs text-muted-foreground">{unit}</span>}
                  {savings && savings > 0 && (
                    <span className="text-xs text-primary font-medium">Save ${savings.toFixed(2)}</span>
                  )}
                </div>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm hover:scale-105 transition-all"
                  onClick={handleAddToCart}
                  disabled={isLoading}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {isLowStock && (
                <div className="flex items-center gap-1 animate-pulse">
                  <div className="h-2 w-2 rounded-full bg-destructive" />
                  <span className="text-xs text-destructive font-medium">Only {stock_count} left!</span>
                </div>
              )}

              {offer && (
                <div className="text-xs text-primary/80 font-medium bg-primary/10 px-2 py-1 rounded hover:bg-primary/20 transition-colors">
                  {offer.description}
                </div>
              )}
            </div>
          </div>
        </Link>
      </Card>
    </div>
  )
}
