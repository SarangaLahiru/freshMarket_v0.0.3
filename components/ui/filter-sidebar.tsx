"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Card } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface FilterSidebarProps {
  className?: string
}

export function FilterSidebar({ className }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState([0, 100])
  const [openSections, setOpenSections] = useState({
    categories: true,
    price: true,
    rating: true,
    brands: true,
    dietary: false,
  })

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <Card className={`p-6 space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        <Button variant="ghost" size="sm" className="text-accent">
          Clear All
        </Button>
      </div>

      {/* Categories */}
      <Collapsible open={openSections.categories} onOpenChange={() => toggleSection("categories")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium">Categories</span>
          {openSections.categories ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          {[
            { id: "fresh-produce", label: "Fresh Produce", count: 156 },
            { id: "meat-seafood", label: "Meat & Seafood", count: 89 },
            { id: "dairy-eggs", label: "Dairy & Eggs", count: 67 },
            { id: "pantry", label: "Pantry Essentials", count: 234 },
            { id: "beverages", label: "Beverages", count: 123 },
            { id: "bakery", label: "Bakery", count: 45 },
          ].map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox id={category.id} />
              <Label htmlFor={category.id} className="flex-1 cursor-pointer">
                {category.label}
              </Label>
              <span className="text-sm text-muted-foreground">({category.count})</span>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Price Range */}
      <Collapsible open={openSections.price} onOpenChange={() => toggleSection("price")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium">Price Range</span>
          {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-2">
          <Slider value={priceRange} onValueChange={setPriceRange} max={100} step={1} className="w-full" />
          <div className="flex items-center justify-between text-sm">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}+</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Rating */}
      <Collapsible open={openSections.rating} onOpenChange={() => toggleSection("rating")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium">Customer Rating</span>
          {openSections.rating ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center space-x-2">
              <Checkbox id={`rating-${rating}`} />
              <Label htmlFor={`rating-${rating}`} className="flex items-center gap-1 cursor-pointer">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${i < rating ? "fill-accent text-accent" : "text-muted-foreground"}`}
                    />
                  ))}
                </div>
                <span className="text-sm">& Up</span>
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Brands */}
      <Collapsible open={openSections.brands} onOpenChange={() => toggleSection("brands")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium">Brands</span>
          {openSections.brands ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          {["Organic Valley", "Fresh Direct", "Local Harvest", "Premium Choice", "Farm Fresh"].map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox id={brand.toLowerCase().replace(" ", "-")} />
              <Label htmlFor={brand.toLowerCase().replace(" ", "-")} className="cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Dietary Preferences */}
      <Collapsible open={openSections.dietary} onOpenChange={() => toggleSection("dietary")}>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2">
          <span className="font-medium">Dietary</span>
          {openSections.dietary ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-2">
          {["Organic", "Gluten-Free", "Vegan", "Vegetarian", "Keto-Friendly", "Non-GMO"].map((dietary) => (
            <div key={dietary} className="flex items-center space-x-2">
              <Checkbox id={dietary.toLowerCase().replace("-", "")} />
              <Label htmlFor={dietary.toLowerCase().replace("-", "")} className="cursor-pointer">
                {dietary}
              </Label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}
