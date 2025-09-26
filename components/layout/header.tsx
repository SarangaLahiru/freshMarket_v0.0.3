"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingCart, User, Heart, MapPin, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchBar } from "@/components/ui/search-bar"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { useAuth } from "@/contexts/auth-context"
import { SimpleDropdown, SimpleDropdownItem, SimpleDropdownSeparator } from "@/components/ui/simple-dropdown"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, isAuthenticated, logout, showLoginModal, showOnboardingFlow } = useAuth()

  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout()
    } else {
      showLoginModal()
    }
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border/30">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>Deliver to: New York, NY 10001</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Link href="/help" className="hover:text-accent transition-colors">
              Help Center
            </Link>
            <Link href="/track" className="hover:text-accent transition-colors">
              Track Order
            </Link>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold text-foreground">FreshMarket</span>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <SearchBar placeholder="Search fresh groceries, organic produce..." />
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span className="hidden lg:inline">Wishlist</span>
            </Button>

            {/* Cart */}
            <CartDrawer />

            {/* User menu */}
            <SimpleDropdown
              trigger={
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden lg:inline">{isAuthenticated ? user?.name || "Account" : "Sign In"}</span>
                </Button>
              }
            >
              {isAuthenticated ? (
                <>
                  <SimpleDropdownItem>
                    <Link href="/profile" className="flex items-center w-full">
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </SimpleDropdownItem>
                  <SimpleDropdownItem>
                    <Link href="/orders" className="flex items-center w-full">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Orders
                    </Link>
                  </SimpleDropdownItem>
                  <SimpleDropdownItem>
                    <Link href="/wishlist" className="flex items-center w-full">
                      <Heart className="mr-2 h-4 w-4" />
                      Wishlist
                    </Link>
                  </SimpleDropdownItem>
                  <SimpleDropdownSeparator />
                  <SimpleDropdownItem onClick={logout} variant="destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </SimpleDropdownItem>
                </>
              ) : (
                <>
                  <SimpleDropdownItem onClick={showLoginModal}>
                    <User className="mr-2 h-4 w-4" />
                    Sign In
                  </SimpleDropdownItem>
                  <SimpleDropdownItem onClick={showOnboardingFlow}>
                    <User className="mr-2 h-4 w-4" />
                    Create Account
                  </SimpleDropdownItem>
                </>
              )}
            </SimpleDropdown>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-4">
          <SearchBar placeholder="Search products..." />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 py-3 border-t border-border/30">
          <Link href="/categories" className="text-sm font-medium hover:text-accent transition-colors">
            All Categories
          </Link>
          <Link href="/fresh" className="text-sm font-medium hover:text-accent transition-colors">
            Fresh Produce
          </Link>
          <Link href="/meat" className="text-sm font-medium hover:text-accent transition-colors">
            Meat & Seafood
          </Link>
          <Link href="/dairy" className="text-sm font-medium hover:text-accent transition-colors">
            Dairy & Eggs
          </Link>
          <Link href="/pantry" className="text-sm font-medium hover:text-accent transition-colors">
            Pantry Essentials
          </Link>
          <Link href="/beverages" className="text-sm font-medium hover:text-accent transition-colors">
            Beverages
          </Link>
          <Link href="/deals" className="text-sm font-medium text-accent hover:text-accent/80 transition-colors">
            Today's Deals
          </Link>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border/30 bg-card/95 backdrop-blur-sm">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            <Link href="/categories" className="block py-2 text-sm font-medium hover:text-accent transition-colors">
              All Categories
            </Link>
            <Link href="/fresh" className="block py-2 text-sm font-medium hover:text-accent transition-colors">
              Fresh Produce
            </Link>
            <Link href="/meat" className="block py-2 text-sm font-medium hover:text-accent transition-colors">
              Meat & Seafood
            </Link>
            <Link href="/dairy" className="block py-2 text-sm font-medium hover:text-accent transition-colors">
              Dairy & Eggs
            </Link>
            <Link href="/pantry" className="block py-2 text-sm font-medium hover:text-accent transition-colors">
              Pantry Essentials
            </Link>
            <Link href="/beverages" className="block py-2 text-sm font-medium hover:text-accent transition-colors">
              Beverages
            </Link>
            <Link
              href="/deals"
              className="block py-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              Today's Deals
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
