"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Clock, Zap, TrendingUp } from "lucide-react"
import { ProductCard } from "@/components/ui/product-card"
import { ProductCardSkeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { api, type ProductWithOffer } from "@/lib/server"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
}

const timerVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "backOut",
    },
  },
}

export function FlashSales() {
  const [products, setProducts] = useState<ProductWithOffer[]>([])
  const [loading, setLoading] = useState(true)
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  })

  useEffect(() => {
    const fetchFlashSaleProducts = async () => {
      try {
        const { products: flashSaleProducts } = await api.getProductsWithOffers({ onSale: true, limit: 8 })
        setProducts(flashSaleProducts)
      } catch (error) {
        console.error("Failed to fetch flash sale products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchFlashSaleProducts()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12"
        >
          <div className="flex items-center gap-4 mb-6 lg:mb-0">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-full">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-balance">Flash Sales Today</h2>
                <p className="text-muted-foreground text-lg flex items-center gap-2 mt-2">
                  <TrendingUp className="h-4 w-4" />
                  Limited time offers with exclusive discounts
                </p>
              </div>
            </div>
          </div>

          <motion.div
            variants={timerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-end gap-3"
          >
            <Badge variant="outline" className="border-primary/30 text-primary font-medium">
              <Clock className="h-3 w-3 mr-1" />
              Sale ends in
            </Badge>
            <div className="flex items-center gap-2">
              <motion.div
                key={timeLeft.hours}
                initial={{ scale: 1.1, rotateY: 180 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-lg shadow-lg"
              >
                {timeLeft.hours.toString().padStart(2, "0")}
                <div className="text-xs opacity-80">hrs</div>
              </motion.div>
              <span className="text-primary font-bold text-xl">:</span>
              <motion.div
                key={timeLeft.minutes}
                initial={{ scale: 1.1, rotateY: 180 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-lg shadow-lg"
              >
                {timeLeft.minutes.toString().padStart(2, "0")}
                <div className="text-xs opacity-80">min</div>
              </motion.div>
              <span className="text-primary font-bold text-xl">:</span>
              <motion.div
                key={timeLeft.seconds}
                initial={{ scale: 1.1, rotateY: 180 }}
                animate={{ scale: 1, rotateY: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-lg shadow-lg"
              >
                {timeLeft.seconds.toString().padStart(2, "0")}
                <div className="text-xs opacity-80">sec</div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard {...product} />
              </motion.div>
            ))}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
            <Zap className="h-4 w-4 mr-2" />
            View All Flash Sales
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
