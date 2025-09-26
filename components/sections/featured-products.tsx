"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "@/components/ui/product-card"
import { ProductCardSkeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { apiClient } from "@/lib/api-client"
import type { ProductWithOffer } from "@/lib/server"

export function FeaturedProducts() {
  const [products, setProducts] = useState<ProductWithOffer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await apiClient.getFeaturedProducts()
        if (response.success && response.data) {
          setProducts(response.data)
        }
      } catch (error) {
        console.error("Failed to fetch featured products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProducts()
  }, [])

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance text-foreground">Featured Products</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Hand-picked selections from our premium collection, featuring the finest quality ingredients and artisanal
            products with exclusive offers.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[...Array(6)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {products.map((product, index) => (
              <div
                key={product.id}
                className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        )}

        <div className="text-center animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-300">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Explore All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
