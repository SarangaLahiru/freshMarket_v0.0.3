"use client"

import { useState } from "react"
import { Grid, List, Filter } from "lucide-react"
import { Header } from "@/components/layout/header"
import { FilterSidebar } from "@/components/ui/filter-sidebar"
import { SortDropdown } from "@/components/ui/sort-dropdown"
import { ProductGrid } from "@/components/ui/product-grid"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const sampleProducts = [
  {
    id: "1",
    name: "Organic Avocados",
    price: 4.99,
    originalPrice: 6.99,
    rating: 4.8,
    reviewCount: 124,
    image: "/organic-avocados.png",
    category: "Fresh Produce",
    isOnSale: true,
  },
  {
    id: "2",
    name: "Wild Salmon Fillet",
    price: 18.99,
    originalPrice: 24.99,
    rating: 4.9,
    reviewCount: 89,
    image: "/fresh-salmon-fillet.jpg",
    category: "Seafood",
    isOnSale: true,
  },
  {
    id: "3",
    name: "Artisan Sourdough Bread",
    price: 5.49,
    originalPrice: 7.99,
    rating: 4.7,
    reviewCount: 156,
    image: "/artisan-sourdough.png",
    category: "Bakery",
    isOnSale: true,
  },
  {
    id: "4",
    name: "Grass-Fed Ribeye Steak",
    price: 28.99,
    originalPrice: 35.99,
    rating: 4.9,
    reviewCount: 67,
    image: "/grass-fed-ribeye-steak.jpg",
    category: "Premium Meat",
    isOnSale: true,
  },
  {
    id: "5",
    name: "Organic Baby Spinach",
    price: 3.99,
    rating: 4.6,
    reviewCount: 203,
    image: "/organic-baby-spinach-leaves.jpg",
    category: "Organic Greens",
    isFeatured: true,
  },
  {
    id: "6",
    name: "Free-Range Chicken Breast",
    price: 12.99,
    rating: 4.8,
    reviewCount: 145,
    image: "/free-range-chicken-breast.jpg",
    category: "Poultry",
    isFeatured: true,
  },
  {
    id: "7",
    name: "Artisan Cheese Selection",
    price: 16.99,
    rating: 4.9,
    reviewCount: 78,
    image: "/artisan-cheese-selection-platter.jpg",
    category: "Gourmet Dairy",
    isFeatured: true,
  },
  {
    id: "8",
    name: "Cold-Pressed Olive Oil",
    price: 22.99,
    rating: 4.7,
    reviewCount: 112,
    image: "/premium-olive-oil-bottle.jpg",
    category: "Pantry Essentials",
    isFeatured: true,
  },
]

export default function CategoriesPage() {
  const [sortBy, setSortBy] = useState("relevance")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <span>Home</span>
          <span>/</span>
          <span>Categories</span>
          <span>/</span>
          <span className="text-foreground">All Products</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">All Products</h1>
            <p className="text-muted-foreground">
              Discover our complete selection of premium groceries and fresh produce
            </p>
          </div>

          <div className="flex items-center gap-4 mt-4 lg:mt-0">
            <Badge variant="secondary" className="px-3 py-1">
              {sampleProducts.length} products found
            </Badge>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <FilterSidebar />
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 p-4 bg-card/50 rounded-lg border border-border/50">
              <div className="flex items-center gap-4">
                {/* Mobile Filter */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden bg-transparent">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                      <SheetDescription>Refine your search to find exactly what you're looking for</SheetDescription>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterSidebar />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* View Mode Toggle */}
                <div className="hidden md:flex items-center gap-1 border border-border/50 rounded-lg p-1">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className="h-8 w-8 p-0"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className="h-8 w-8 p-0"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <SortDropdown value={sortBy} onValueChange={setSortBy} />
            </div>

            {/* Products */}
            <ProductGrid products={sampleProducts} />

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Products
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
