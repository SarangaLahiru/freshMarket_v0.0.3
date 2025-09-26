// components/featured-categories.tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CategoryCard } from "@/components/ui/category-card";
import { CategoryCardSkeleton } from "../ui/skeleton";
import { apiClient } from "@/lib/api-client";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 0.96, transition: { duration: 0.35 } },
};

export function FeaturedCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiClient.getCategories();
        setCategories(data.data);
      } catch (e) {
        console.error("Failed to fetch categories:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Adjust card width based on screen size
  const cardWidth = useMemo(() => {
    if (typeof window === "undefined") return 210;
    return window.innerWidth < 640 ? 160 : window.innerWidth < 1024 ? 180 : 210;
  }, []);

  const scrollByCards = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardsToScroll = window.innerWidth < 640 ? 2 : 3; // Scroll fewer cards on mobile
    const delta = (dir === "left" ? -1 : 1) * (cardWidth * cardsToScroll);
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="py-4 sm:py-6">
      <div className="container mx-auto px-4 relative overflow-x-hidden">
        {/* Arrows positioned on sides */}
        {!loading && (
          <div className="absolute inset-y-0 left-0 right-0 flex justify-between items-center pointer-events-none">
            <button
              aria-label="Previous"
              onClick={() => scrollByCards("left")}
              className="pointer-events-auto rounded-full border border-border bg-background/90 hover:bg-muted p-2 sm:p-3 transition-all shadow-md z-10 -translate-x-2 sm:-translate-x-4"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
            <button
              aria-label="Next"
              onClick={() => scrollByCards("right")}
              className="pointer-events-auto rounded-full border border-border bg-background/90 hover:bg-muted p-2 sm:p-3 transition-all shadow-md z-10 translate-x-2 sm:translate-x-4"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 sm:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <CategoryCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="relative"
          >
            {/* Horizontal carousel with snap + drag */}
            <motion.div
              ref={scrollerRef}
              className="flex gap-4 sm:gap-6 overflow-x-hidden scroll-smooth snap-x snap-mandatory pb-4 touch-pan-x"
              drag="x"
              dragConstraints={{ left: -200, right: 200 }}
              dragElastic={0.1}
              onDragEnd={() => {
                // Optional: Snap to nearest card on drag end
                const el = scrollerRef.current;
                if (!el) return;
                const scrollLeft = el.scrollLeft;
                const nearestCard = Math.round(scrollLeft / cardWidth) * cardWidth;
                el.scrollTo({ left: nearestCard, behavior: "smooth" });
              }}
            >
              {categories.map((c) => (
                <motion.div
                  key={c.id}
                  variants={itemVariants}
                  className="snap-start shrink-0"
                  style={{ width: cardWidth }}
                >
                  <CategoryCard
                    imageSrc={c.image}
                    title={c.name}
                    description={`${c.productCount}+ Products`}
                    onClick={() => (window.location.href = `/categories?category=${encodeURIComponent(c.id)}`)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}