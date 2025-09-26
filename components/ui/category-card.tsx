// components/ui/category-card.tsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  imageSrc: string;        // round photo (png/jpg)
  title: string;
  description?: string;    // "125+ Products"
  className?: string;
  onClick?: () => void;
}

export function CategoryCard({
  imageSrc,
  title,
  description,
  className,
  onClick,
}: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -6, rotate: 1.5 }}
      whileTap={{ scale: 0.96, rotate: -1.5 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={className}
    >
      <Card
        onClick={onClick}
        className="group cursor-pointer h-full rounded-full border-border/30 bg-card/95 backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-primary/25 p-2"
      >
        <div className="px-8 py-10 text-center flex flex-col items-center justify-center">
          <div className="relative mb-6 h-28 w-28 shrink-0 rounded-full">
            <div className="absolute inset-0 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="rounded-full object-cover"
              sizes="112px"
              priority={false}
            />
          </div>

          <h3 className="font-semibold text-base sm:text-lg text-card-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          {description && (
            <Badge
              variant="secondary"
              className="mt-2 border-0 bg-secondary/70 text-secondary-foreground rounded-full px-3 py-1"
            >
              {description}
            </Badge>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
