import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function PromotionalBanners() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Large banner */}
          <Card className="relative overflow-hidden bg-gradient-to-r from-accent/20 to-accent/5 border-border/50">
            <div className="flex flex-col lg:flex-row items-center p-8 lg:p-12">
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl lg:text-3xl font-bold">
                  Organic Produce
                  <span className="block text-accent">50% Off</span>
                </h3>
                <p className="text-muted-foreground">
                  Fresh, certified organic fruits and vegetables delivered daily from local farms.
                </p>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Shop Organic
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="relative w-48 h-48 lg:w-64 lg:h-64 mt-6 lg:mt-0">
                <Image
                  src="/fresh-organic-vegetables-basket.png"
                  alt="Organic vegetables"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </Card>

          {/* Two smaller banners */}
          <div className="space-y-8">
            <Card className="relative overflow-hidden bg-gradient-to-r from-secondary to-secondary/50 border-border/50">
              <div className="flex items-center p-6">
                <div className="flex-1 space-y-3">
                  <h4 className="text-xl font-bold">Premium Meats</h4>
                  <p className="text-sm text-muted-foreground">Grass-fed, hormone-free selections</p>
                  <Button variant="outline" size="sm">
                    Explore
                  </Button>
                </div>
                <div className="relative w-24 h-24">
                  <Image src="/premium-meat-cuts.jpg" alt="Premium meat" fill className="object-cover rounded-lg" />
                </div>
              </div>
            </Card>

            <Card className="relative overflow-hidden bg-gradient-to-r from-muted to-muted/50 border-border/50">
              <div className="flex items-center p-6">
                <div className="flex-1 space-y-3">
                  <h4 className="text-xl font-bold">Artisan Bakery</h4>
                  <p className="text-sm text-muted-foreground">Fresh baked daily, traditional recipes</p>
                  <Button variant="outline" size="sm">
                    Order Fresh
                  </Button>
                </div>
                <div className="relative w-24 h-24">
                  <Image
                    src="/artisan-bread-bakery.jpg"
                    alt="Artisan bakery"
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
