import Image from "next/image"
import { ArrowRight, Clock, Truck, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Premium groceries
                <span className="text-accent block">delivered fresh</span>
              </h1>
              <p className="text-lg text-muted-foreground text-pretty max-w-lg">
                Experience the finest selection of organic produce, artisanal goods, and everyday essentials delivered
                to your doorstep in under 30 minutes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Start Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg">
                View Categories
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm font-medium">30min Delivery</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <Shield className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm font-medium">Quality Guaranteed</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <Truck className="h-6 w-6 text-accent" />
                </div>
                <p className="text-sm font-medium">Free Delivery</p>
              </div>
            </div>
          </div>

          {/* Right content - Hero image */}
          <div className="relative">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5">
              <Image
                src="/fresh-grocery-basket-with-organic-vegetables-and-f.jpg"
                alt="Fresh grocery basket with organic produce"
                fill
                className="object-cover"
                priority
              />

              {/* Floating cards */}
              <Card className="absolute top-4 right-4 p-3 bg-card/90 backdrop-blur-sm border-border/50">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-xs font-medium">Fresh Today</span>
                </div>
              </Card>

              <Card className="absolute bottom-4 left-4 p-3 bg-card/90 backdrop-blur-sm border-border/50">
                <div className="text-center">
                  <p className="text-lg font-bold text-accent">$0</p>
                  <p className="text-xs text-muted-foreground">Delivery Fee</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
