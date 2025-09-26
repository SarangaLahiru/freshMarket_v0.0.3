"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShoppingBag,
  Leaf,
  Star,
  Zap,
} from "lucide-react";
import { HeroSkeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { apiClient } from "@/lib/api-client";

// ---------------- Types ----------------
interface Banner {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: string;
  isActive: Boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// ---------------- Animation ----------------
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
    scale: 0.98,
    rotate: direction > 0 ? 0.2 : -0.2,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 40 : -40,
    opacity: 0,
    scale: 0.98,
    rotate: direction < 0 ? -0.2 : 0.2,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
};

const textVariants = {
  enter: (direction: number) => ({ y: direction > 0 ? 10 : -10, opacity: 0 }),
  center: { y: 0, opacity: 1, transition: { duration: 0.45, ease: "easeOut" } },
  exit: (direction: number) => ({
    y: direction < 0 ? 10 : -10,
    opacity: 0,
    transition: { duration: 0.35 },
  }),
};

// Icon mapping
const iconMap = {
  Leaf: Leaf,
  Star: Star,
  Zap: Zap,
};

// ---------------- Component ----------------
export default function HeroCarousel() {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const imageIndex =
    ((page % banners.length) + banners.length) % banners.length;
  const currentBanner = banners[imageIndex];
  const Icon = currentBanner?.icon
    ? iconMap[currentBanner.icon as keyof typeof iconMap]
    : Leaf;

  // Fetch banners
  useEffect(() => {
    async function fetchBanners() {
      try {
        setIsLoading(true);
        const bannerData = await apiClient.getBanners();
        setBanners(bannerData.data);
        setIsLoading(false);
      } catch (err) {
        setError("Failed to load banners");
        setIsLoading(false);
      }
    }
    fetchBanners();
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isPaused || isReducedMotion || isLoading || error) {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
      return;
    }
    autoplayRef.current = setInterval(() => paginate(1), 4000);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isPaused, isReducedMotion, isLoading, error]);

  // Reset skeleton on slide change
  useEffect(() => {
    setImgLoading(true);
  }, [page]);

  const paginate = (newDirection: number) => {
    setPage(([p]) => [p + newDirection, newDirection]);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 1500);
  };

  const goToSlide = (slideIndex: number) => {
    const newDirection = slideIndex > imageIndex ? 1 : -1;
    setPage([slideIndex, newDirection]);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 1500);
  };

  if (isLoading) {
    return (
      <div className="relative w-full">
        <HeroSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative w-full text-center p-8 text-red-600">
        {error}
      </div>
    );
  }

  if (banners.length === 0) {
    return (
      <div className="relative w-full text-center p-8">
        No banners available
      </div>
    );
  }

  return (
    <div className="relative w-full">
      <section
        aria-roledescription="carousel"
        aria-label="Featured grocery promotions"
        className="relative isolate mx-4 rounded-3xl mt-4 overflow-hidden dark:from-slate-900 dark:via-slate-900 dark:to-slate-900"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background image layer */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <Image
            src="https://react.marketpro.wowtheme7.com/static/media/banner-bg2.f659103e34637fa66275.png"
            alt="Decorative background"
            fill
            className="rounded-2xl max-lg:object-cover"
            priority
          />
        </div>

        {/* Content wrapper */}
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-10 py-8 sm:py-10 md:py-12 lg:py-14 xl:py-16 lg:min-h-[65vh]">
            {/* Image Section */}
            <div className="order-1 lg:order-1 flex items-center justify-center lg:justify-start">
              <div className="w-full max-w-[360px] sm:max-w-[420px] md:max-w-[500px] relative">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={page}
                      custom={direction}
                      variants={isReducedMotion ? {} : slideVariants}
                      initial={isReducedMotion ? false : "enter"}
                      animate="center"
                      exit="exit"
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentBanner.image}
                        alt={currentBanner.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 80vw, 40vw"
                        className={`object-contain p-4 sm:p-6 transition-opacity duration-300 ${
                          imgLoading ? "opacity-0" : "opacity-100"
                        }`}
                        onLoadingComplete={() => setImgLoading(false)}
                        priority
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="order-2 lg:order-2 text-center lg:text-left flex flex-col items-center lg:items-start gap-3 sm:gap-4">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={page}
                  custom={direction}
                  variants={isReducedMotion ? {} : textVariants}
                  initial={isReducedMotion ? false : "enter"}
                  animate="center"
                  exit="exit"
                  className="flex flex-col items-center lg:items-start gap-3 sm:gap-4"
                >
                  {/* Icon */}
                  <motion.div
                    className="inline-flex items-center justify-center p-3 sm:p-4 rounded-xl bg-primary shadow-lg"
                    whileHover={isReducedMotion ? {} : { scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>

                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h1 className="font-extrabold tracking-tight text-neutral-900 dark:text-white [font-size:clamp(1.25rem,3.8vw,2.75rem)]">
                      {currentBanner.title}
                    </h1>
                    <h2 className="font-semibold text-emerald-700 dark:text-emerald-300 [font-size:clamp(0.95rem,2.8vw,1.5rem)]">
                      {currentBanner.subtitle}
                    </h2>
                  </div>

                  {/* Description */}
                  <p className="max-w-prose text-neutral-700 dark:text-neutral-300 leading-relaxed [font-size:clamp(0.85rem,2.4vw,1.125rem)]">
                    {currentBanner.description}
                  </p>

                  {/* CTA Button */}

                  <Button variant="default" size="lg" className="">
                    Shop Now
                    <ShoppingBag className="w-5 h-5" />
                  </Button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:px-4 pointer-events-none">
          <motion.button
            aria-label="Previous slide"
            onClick={() => paginate(-1)}
            className="pointer-events-auto inline-flex items-center justify-center size-10 sm:size-11 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur-md ring-1 ring-black/10 hover:bg-white shadow-md transition-colors"
            whileHover={isReducedMotion ? {} : { scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <ChevronLeft className="size-5 text-emerald-700 dark:text-emerald-300" />
          </motion.button>
          <motion.button
            aria-label="Next slide"
            onClick={() => paginate(1)}
            className="pointer-events-auto inline-flex items-center justify-center size-10 sm:size-11 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur-md ring-1 ring-black/10 hover:bg-white shadow-md transition-colors"
            whileHover={isReducedMotion ? {} : { scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <ChevronRight className="size-5 text-emerald-700 dark:text-emerald-300" />
          </motion.button>
        </div>

        {/* Down arrow hint */}
        <div className="hidden sm:flex absolute bottom-3 left-1/2 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-primary shadow-md">
          <div className=" relative  top-2">
            {" "}
            <ChevronDown className="m-1.5  h-10 w-10 text-white animate-bounce" />
          </div>
        </div>
      </section>

      {/* Keyframes for shimmer */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }
        @keyframes btnshine {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(180%);
          }
        }
      `}</style>
    </div>
  );
}
