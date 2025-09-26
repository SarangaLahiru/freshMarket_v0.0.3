import type React from "react"
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />
}

function ProductCardSkeleton() {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-4 transition-all duration-300">
      <div className="aspect-square overflow-hidden rounded-lg bg-muted mb-4">
        <Skeleton className="h-full w-full" />
      </div>

      <div className="space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-4 w-8" />
          </div>
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
    </div>
  )
}

function CategoryCardSkeleton() {
  return (
    <div className="group relative overflow-hidden rounded-full border border-border/50 bg-card/95 p-6 transition-all duration-300 backdrop-blur-md">
      <div className="flex flex-col items-center text-center space-y-4">
        <Skeleton className="h-24 w-24 rounded-full" />
        <Skeleton className="h-5 w-28 rounded-full" />
        <Skeleton className="h-4 w-24 rounded-full" />
      </div>
    </div>
  );
}


 function HeroSkeleton() {
  return (
    <section className="relative  mx-4 mt-4 overflow-hidden bg-white rounded-3xl">
      {/* bg */}
      <div className="absolute inset-0 -z-10">
        <Skeleton className="h-full w-full rounded-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 py-10 sm:py-12 md:py-16 lg:grid-cols-2">
          {/* image bubble */}
          <div className="flex items-center justify-center">
            <div className="relative h-[260px] w-[320px] sm:h-[320px] sm:w-[420px]">
              <Skeleton className="absolute inset-0 rounded-2xl" />
            </div>
          </div>

          {/* text block */}
          <div className="space-y-4 text-center lg:text-left">
            <Skeleton className="mx-auto h-12 w-12 rounded-xl lg:mx-0" />
            <Skeleton className="mx-auto h-8 w-64 lg:mx-0" />
            <Skeleton className="mx-auto h-6 w-56 lg:mx-0" />
            <Skeleton className="mx-auto h-5 w-80 lg:mx-0" />
            <div className="flex justify-center lg:justify-start">
              <Skeleton className="h-11 w-36 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* nav buttons */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-3 sm:px-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Skeleton className="pointer-events-auto h-11 w-11 rounded-full" />
          <Skeleton className="pointer-events-auto h-11 w-11 rounded-full" />
        </div>
      </div>
    </section>
  )};
export { Skeleton, ProductCardSkeleton, CategoryCardSkeleton, HeroSkeleton }
