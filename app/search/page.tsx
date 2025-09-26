"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Search, X, Filter } from "lucide-react"
import { Header } from "@/components/layout/header"
import { FilterSidebar } from "@/components/ui/filter-sidebar"
import { SortDropdown } from "@/components/ui/sort-dropdown"
import { ProductGrid } from "@/components/ui/product-grid"
import { ProductCardSkeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { apiClient } from "@/lib/api-client"
import type { ProductWithOffer } from "@/lib/server"
import { showErrorToast } from "@/lib/toast-helpers"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState(searchParams.get("q") || "")
  const [products, setProducts] = useState<ProductWithOffer[]>([])
  const [loading, setLoading] = useState(false)
  const [sortBy, setSortBy] = useState("relevance")
  const [totalResults, setTotalResults] = useState(0)
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    onSale: searchParams.get("onSale") === "true",
    featured: searchParams.get("featured") === "true",
  })

  const performSearch = async (searchQuery: string, currentFilters = filters) => {
    if (!searchQuery.trim()) {
      setProducts([])
      setTotalResults(0)
      return
    }

    setLoading(true)
    try {
      const response = await apiClient.getProducts({
        search: searchQuery,
        category: currentFilters.category || undefined,
        onSale: currentFilters.onSale || undefined,
        featured: currentFilters.featured || undefined,
        limit: 20,
      })

      if (response.success && response.data) {
        let filteredProducts = response.data.products || []

        // Apply price filters
        if (currentFilters.minPrice) {
          const minPrice = Number.parseFloat(currentFilters.minPrice)
          filteredProducts = filteredProducts.filter((p) => (p.finalPrice || p.price) >= minPrice)
        }

        if (currentFilters.maxPrice) {
          const maxPrice = Number.parseFloat(currentFilters.maxPrice)
          filteredProducts = filteredProducts.filter((p) => (p.finalPrice || p.price) <= maxPrice)
        }

        // Apply sorting
        if (sortBy === "price_low") {
          filteredProducts.sort((a, b) => (a.finalPrice || a.price) - (b.finalPrice || b.price))
        } else if (sortBy === "price_high") {
          filteredProducts.sort((a, b) => (b.finalPrice || b.price) - (a.finalPrice || a.price))
        } else if (sortBy === "rating") {
          filteredProducts.sort((a, b) => b.rating - a.rating)
        } else if (sortBy === "name") {
          filteredProducts.sort((a, b) => a.name.localeCompare(b.name))
        }

        setProducts(filteredProducts)
        setTotalResults(filteredProducts.length)
      } else {
        showErrorToast("Search failed", response.message)
        setProducts([])
        setTotalResults(0)
      }
    } catch (error) {
      console.error("Search error:", error)
      showErrorToast("Search error", "Something went wrong while searching")
      setProducts([])
      setTotalResults(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const searchQuery = searchParams.get("q")
    if (searchQuery) {
      setQuery(searchQuery)
      performSearch(searchQuery)
    }
  }, [searchParams])

  useEffect(() => {
    if (query) {
      performSearch(query)
    }
  }, [sortBy, filters])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      const params = new URLSearchParams()
      params.set("q", query.trim())

      // Preserve filters in URL
      if (filters.category) params.set("category", filters.category)
      if (filters.minPrice) params.set("minPrice", filters.minPrice)
      if (filters.maxPrice) params.set("maxPrice", filters.maxPrice)
      if (filters.onSale) params.set("onSale", "true")
      if (filters.featured) params.set("featured", "true")

      router.push(`/search?${params.toString()}`)
    }
  }

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters)

    // Update URL with new filters
    const params = new URLSearchParams()
    if (query) params.set("q", query)
    if (newFilters.category) params.set("category", newFilters.category)
    if (newFilters.minPrice) params.set("minPrice", newFilters.minPrice)
    if (newFilters.maxPrice) params.set("maxPrice", newFilters.maxPrice)
    if (newFilters.onSale) params.set("onSale", "true")
    if (newFilters.featured) params.set("featured", "true")

    router.replace(`/search?${params.toString()}`)
  }

  const clearSearch = () => {
    setQuery("")
    setProducts([])
    setTotalResults(0)
    router.push("/search")
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="flex items-center gap-4 mb-4">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-10 pr-10 bg-secondary/50 border-border/50 focus:bg-secondary focus:border-accent/50"
              />
              {query && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                  onClick={clearSearch}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            <Button
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              disabled={!query.trim()}
            >
              Search
            </Button>
          </form>

          {query && (
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">Search results for "{query}"</h1>
              <Badge variant="secondary" className="px-3 py-1">
                {loading ? "Searching..." : `${totalResults} results found`}
              </Badge>
            </div>
          )}
        </div>

        {query ? (
          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <FilterSidebar filters={filters} onFiltersChange={handleFilterChange} />
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 p-4 bg-card/50 rounded-lg border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-muted-foreground">
                    {loading ? "Searching..." : `Showing ${totalResults} results for "${query}"`}
                  </div>

                  {/* Mobile Filter Button */}
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
                        <Filter className="h-4 w-4 mr-2" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <FilterSidebar filters={filters} onFiltersChange={handleFilterChange} />
                    </SheetContent>
                  </Sheet>
                </div>

                <SortDropdown value={sortBy} onValueChange={setSortBy} />
              </div>

              {/* Results */}
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <ProductCardSkeleton key={i} />
                  ))}
                </div>
              ) : products.length > 0 ? (
                <ProductGrid products={products} />
              ) : (
                <div className="text-center py-16">
                  <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No results found</h3>
                  <p className="text-muted-foreground mb-6">Try adjusting your search terms or browse our categories</p>
                  <Button variant="outline" onClick={() => router.push("/categories")}>
                    Browse Categories
                  </Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Start your search</h3>
            <p className="text-muted-foreground mb-6">
              Enter a product name, brand, or category to find what you're looking for
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
              {["Organic", "Fresh Produce", "Dairy", "Meat", "Seafood"].map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setQuery(suggestion)
                    router.push(`/search?q=${encodeURIComponent(suggestion)}`)
                  }}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
