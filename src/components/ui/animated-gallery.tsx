"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ImageLightbox } from "./image-lightbox";
import { OptimizedImage } from "./optimized-image";
import { cn } from "@/lib/utils";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  thumbnail?: string;
}

interface AnimatedGalleryProps {
  images: GalleryImage[];
  className?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showThumbnails?: boolean;
  showControls?: boolean;
  aspectRatio?: "square" | "video" | "portrait" | "auto";
  variant?: "default" | "minimal" | "showcase";
}

export function AnimatedGallery({
  images,
  className,
  autoPlay = false,
  autoPlayInterval = 5000,
  showThumbnails = true,
  showControls = true,
  aspectRatio = "auto",
  variant = "default",
}: AnimatedGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [direction, setDirection] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play functionality
  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      goToNext();
    }, autoPlayInterval);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  // Navigation functions
  const goToNext = () => {
    setDirection(1);
    setCurrentIndex(prev => (prev + 1) % images.length);
  };

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-play control
  const toggleAutoPlay = () => {
    if (isPlaying) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
    setIsPlaying(!isPlaying);
  };

  // Start auto-play when enabled
  React.useEffect(() => {
    if (isPlaying) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }

    return () => stopAutoPlay();
  }, [isPlaying, autoPlayInterval]);

  // Animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const thumbnailVariants = {
    inactive: {
      scale: 0.9,
      opacity: 0.6,
    },
    active: {
      scale: 1,
      opacity: 1,
    },
  };

  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case "square":
        return "aspect-square";
      case "video":
        return "aspect-video";
      case "portrait":
        return "aspect-[3/4]";
      default:
        return "aspect-[4/3]";
    }
  };

  if (images.length === 0) {
    return (
      <Card className="flex items-center justify-center p-8">
        <p className="text-muted-foreground">Aucune image disponible</p>
      </Card>
    );
  }

  const currentImage = images[currentIndex];

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main Gallery */}
      <Card
        className={cn(
          "overflow-hidden",
          variant === "minimal" && "border-0 shadow-none"
        )}
      >
        <div className={cn("relative", getAspectRatioClass())}>
          {/* Main Image Container */}
          <div className="relative h-full w-full overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
                onClick={() => setLightboxOpen(true)}
              >
                <OptimizedImage
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fill
                  className="cursor-zoom-in object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={currentIndex === 0}
                />
              </motion.div>
            </AnimatePresence>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

            {/* Navigation Controls */}
            {showControls && images.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={goToPrevious}
                  className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/90 text-gray-700 shadow-lg hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={goToNext}
                  className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/90 text-gray-700 shadow-lg hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}

            {/* Top Controls */}
            <div className="absolute top-2 right-2 flex gap-2">
              {/* Auto-play Toggle */}
              {images.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleAutoPlay}
                  className="bg-white/90 text-gray-700 shadow-lg hover:bg-white"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                </Button>
              )}

              {/* Fullscreen Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLightboxOpen(true)}
                className="bg-white/90 text-gray-700 shadow-lg hover:bg-white"
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute bottom-2 left-2 rounded-lg bg-black/70 px-2 py-1 text-xs text-white backdrop-blur-sm">
                {currentIndex + 1} / {images.length}
              </div>
            )}

            {/* Caption */}
            {currentImage.caption && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute right-2 bottom-2 max-w-xs rounded-lg bg-black/70 px-3 py-2 text-xs text-white backdrop-blur-sm"
              >
                {currentImage.caption}
              </motion.div>
            )}
          </div>
        </div>
      </Card>

      {/* Thumbnails */}
      {showThumbnails && images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <motion.button
              key={index}
              variants={thumbnailVariants}
              animate={index === currentIndex ? "active" : "inactive"}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goToSlide(index)}
              className={cn(
                "relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all",
                index === currentIndex
                  ? "border-green-500 ring-2 ring-green-500/20"
                  : "border-transparent hover:border-gray-300"
              )}
            >
              <Image
                src={image.thumbnail || image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="64px"
              />
            </motion.button>
          ))}
        </div>
      )}

      {/* Progress Indicators */}
      {images.length > 1 && variant === "showcase" && (
        <div className="flex justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                index === currentIndex
                  ? "w-8 bg-green-500"
                  : "w-2 bg-gray-300 hover:bg-gray-400"
              )}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      <ImageLightbox
        images={images.map(img => ({
          src: img.src,
          alt: img.alt,
          caption: img.caption,
        }))}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        initialIndex={currentIndex}
      />
    </div>
  );
}
