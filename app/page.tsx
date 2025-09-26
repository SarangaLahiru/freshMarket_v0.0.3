import { Header } from "@/components/layout/header"
import { FeaturedCategories } from "@/components/sections/featured-categories"
import { FlashSales } from "@/components/sections/flash-sales"
import { FeaturedProducts } from "@/components/sections/featured-products"
import { PromotionalBanners } from "@/components/sections/promotional-banners"
import { Footer } from "@/components/layout/footer"
import HeroCarousel from "@/components/layout/hero-carousel"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="bg-white">
        <HeroCarousel />
        <FeaturedCategories />
        <FlashSales />
        <PromotionalBanners />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  )
}
