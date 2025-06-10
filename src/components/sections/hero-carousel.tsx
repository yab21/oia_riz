"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text";
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { AnimatedGridPattern } from "@/components/magicui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";
import Image from "next/image";

// Types pour les slides
interface HeroSlide {
  id: number;
  title: React.ReactNode;
  subtitle?: string;
  images: {
    src: string;
    alt: string;
    position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
    rotation: number;
  }[];
  badge: {
    title: string;
    subtitle: string;
  };
  buttons?: {
    primary?: {
      text: string;
      href: string;
    };
    secondary?: {
      text: string;
      href: string;
    };
  };
  textPosition: "left" | "right";
  colorScheme: "beige" | "green";
}

// Configuration des slides avec les couleurs OIA RIZ
const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: (
      <AnimatedGradientText className="text-5xl leading-tight font-bold text-[#a6c96a] md:text-6xl lg:text-7xl">
        Cultiver le riz, c'est aussi cultiver{" "}
        <span className="bg-gradient-to-r from-[#253e0c] via-[#648528] to-[#a6c96a] bg-clip-text text-transparent">
          la dignité
        </span>
        ,{" "}
        <span className="bg-gradient-to-r from-[#648528] via-[#a6c96a] to-[#253e0c] bg-clip-text text-transparent">
          la solidarité
        </span>{" "}
        et{" "}
        <span className="bg-gradient-to-r from-[#a6c96a] via-[#253e0c] to-[#648528] bg-clip-text text-transparent">
          l'espoir
        </span>
        .
      </AnimatedGradientText>
    ),
    images: [
      {
        src: "/images/producteurs-1.jpg",
        alt: "Producteurs de riz OIA",
        position: "top-left",
        rotation: 2,
      },
      {
        src: "/images/bureau-executif.jpg",
        alt: "Bureau exécutif OIA RIZ",
        position: "bottom-left",
        rotation: -1,
      },
      {
        src: "/images/producteurs-champs.jpg",
        alt: "Producteurs de riz dans les champs",
        position: "top-right",
        rotation: 1,
      },
      {
        src: "/images/reunion-bureau.jpg",
        alt: "Réunion du bureau exécutif",
        position: "bottom-right",
        rotation: -2,
      },
    ],
    badge: {
      title: "Nos producteurs",
      subtitle: "& bureau exécutif",
    },
    textPosition: "right",
    colorScheme: "beige",
  },
  {
    id: 2,
    title: (
      <AnimatedShinyText className="text-3xl leading-tight font-bold text-[#f1f1e5] md:text-4xl lg:text-5xl">
        Une agriculture saine, des producteurs épanouis, une organisation
        solidaire et fière.
      </AnimatedShinyText>
    ),
    subtitle: "Voilà ce en quoi nous croyons.",
    images: [
      {
        src: "/images/actions-1.jpg",
        alt: "Formation des producteurs",
        position: "top-left",
        rotation: 1,
      },
      {
        src: "/images/structuration-cooperative.jpg",
        alt: "Structuration coopérative",
        position: "bottom-left",
        rotation: -2,
      },
      {
        src: "/images/commercialisation.jpg",
        alt: "Appui à la commercialisation",
        position: "top-right",
        rotation: 2,
      },
      {
        src: "/images/certification-qualite.jpg",
        alt: "Certification qualité",
        position: "bottom-right",
        rotation: -1,
      },
    ],
    badge: {
      title: "Nos actions",
      subtitle: "sur le terrain",
    },
    buttons: {
      primary: {
        text: "Rejoignez-nous",
        href: "/organisation",
      },
      secondary: {
        text: "Nos produits",
        href: "/produits",
      },
    },
    textPosition: "left",
    colorScheme: "green",
  },
];

// Constantes d'animation selon les règles OIA
const ANIMATION_CONSTANTS = {
  DURATION: {
    SLIDE_TRANSITION: 0.6, // 600ms pour les transitions de slides
    AUTO_PLAY: 8000, // 8 secondes par slide
  },
  EASING: [0.25, 0.1, 0.25, 1], // ease-out naturel
};

// Animation variants pour les images
const imageVariants = {
  enter: {
    scale: 0.8,
    opacity: 0,
    rotate: 0,
  },
  center: (rotation: number) => ({
    scale: 1,
    opacity: 1,
    rotate: rotation,
  }),
  exit: {
    scale: 0.8,
    opacity: 0,
    rotate: 0,
  },
};

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState(1);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, ANIMATION_CONSTANTS.DURATION.AUTO_PLAY);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Navigation functions
  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // Animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  const currentSlideData = heroSlides[currentSlide];
  const isBeige = currentSlideData.colorScheme === "beige";

  return (
    <section
      className={cn(
        "relative overflow-hidden py-20 font-sans transition-colors duration-1000 lg:py-32",
        isBeige
          ? "bg-[#f1f1e5]"
          : "bg-gradient-to-br from-[#a6c96a] via-[#648528] to-[#253e0c]"
      )}
    >
      {/* Arrière-plan animé avec motif subtil */}
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={isBeige ? 0.05 : 0.1}
        duration={3}
        repeatDelay={1}
        className={cn(
          "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
          "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
        )}
      />

      {/* Overlay décoratif */}
      <div
        className={cn(
          "absolute inset-0 opacity-20",
          isBeige
            ? "bg-gradient-to-br from-[#a6c96a]/10 to-[#648528]/5"
            : "bg-gradient-to-br from-[#f1f1e5]/10 to-transparent"
        )}
      />

      {/* Contrôles de navigation */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-4">
        {/* Auto-play toggle */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-105",
            isBeige
              ? "bg-[#648528]/90 text-[#f1f1e5] hover:bg-[#648528]"
              : "bg-[#f1f1e5]/90 text-[#253e0c] hover:bg-[#f1f1e5]"
          )}
          aria-label={isAutoPlaying ? "Pause carousel" : "Play carousel"}
        >
          {isAutoPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5" />
          )}
        </button>

        {/* Navigation arrows */}
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-105",
              isBeige
                ? "bg-[#648528]/90 text-[#f1f1e5] hover:bg-[#648528]"
                : "bg-[#f1f1e5]/90 text-[#253e0c] hover:bg-[#f1f1e5]"
            )}
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full shadow-lg backdrop-blur-sm transition-all hover:scale-105",
              isBeige
                ? "bg-[#648528]/90 text-[#f1f1e5] hover:bg-[#648528]"
                : "bg-[#f1f1e5]/90 text-[#253e0c] hover:bg-[#f1f1e5]"
            )}
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Indicateurs de progression */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-3">
        {heroSlides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              "h-3 rounded-full shadow-sm transition-all duration-300",
              index === currentSlide ? "w-10" : "w-3 hover:w-6",
              isBeige
                ? index === currentSlide
                  ? "bg-[#648528]"
                  : "bg-[#648528]/60 hover:bg-[#648528]/80"
                : index === currentSlide
                  ? "bg-[#f1f1e5]"
                  : "bg-[#f1f1e5]/60 hover:bg-[#f1f1e5]/80"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slides container */}
      <div className="relative z-10 container mx-auto px-4">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: ANIMATION_CONSTANTS.DURATION.SLIDE_TRANSITION,
              ease: ANIMATION_CONSTANTS.EASING,
            }}
            className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2"
          >
            {/* Contenu dynamique basé sur textPosition */}
            {currentSlideData.textPosition === "left" ? (
              <>
                {/* Texte à gauche */}
                <div className="text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="font-heading mb-8"
                  >
                    {currentSlideData.title}
                  </motion.div>

                  {currentSlideData.subtitle && (
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className={cn(
                        "font-body mb-12 text-2xl font-semibold",
                        isBeige ? "text-[#648528]" : "text-[#f1f1e5]"
                      )}
                    >
                      {currentSlideData.subtitle}
                    </motion.p>
                  )}

                  {!currentSlideData.subtitle && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="mb-8 flex justify-center lg:justify-start"
                    >
                      <div
                        className={cn(
                          "h-2 w-32 rounded-full shadow-lg",
                          isBeige
                            ? "bg-gradient-to-r from-[#648528] via-[#a6c96a] to-[#253e0c]"
                            : "bg-gradient-to-r from-[#f1f1e5] via-[#f1f1e5]/80 to-[#f1f1e5]/60"
                        )}
                      ></div>
                    </motion.div>
                  )}

                  {/* Boutons CTA */}
                  {currentSlideData.buttons && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                      className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
                    >
                      {currentSlideData.buttons?.primary && (
                        <Button
                          asChild
                          size="lg"
                          className={cn(
                            "font-body transform rounded-2xl px-8 py-4 font-semibold shadow-2xl transition-all duration-300 hover:scale-105",
                            isBeige
                              ? "bg-gradient-to-r from-[#648528] to-[#a6c96a] text-[#f1f1e5] hover:from-[#253e0c] hover:to-[#648528]"
                              : "bg-gradient-to-r from-[#f1f1e5] to-[#f1f1e5]/90 text-[#253e0c] hover:from-[#f1f1e5] hover:to-[#f1f1e5]/80"
                          )}
                        >
                          <Link
                            href={currentSlideData.buttons!.primary!.href}
                            className="inline-flex items-center gap-3"
                          >
                            {currentSlideData.buttons!.primary!.text}
                            <ArrowRight className="h-5 w-5" />
                          </Link>
                        </Button>
                      )}

                      {currentSlideData.buttons?.secondary && (
                        <Button
                          asChild
                          variant="outline"
                          size="lg"
                          className={cn(
                            "font-body transform rounded-2xl border-2 px-8 py-4 font-semibold transition-all duration-300 hover:scale-105",
                            isBeige
                              ? "border-[#648528] text-[#648528] hover:bg-[#648528] hover:text-[#f1f1e5]"
                              : "border-[#f1f1e5] text-[#f1f1e5] hover:bg-[#f1f1e5] hover:text-[#253e0c]"
                          )}
                        >
                          <Link
                            href={currentSlideData.buttons!.secondary!.href}
                            className="inline-flex items-center gap-3"
                          >
                            {currentSlideData.buttons!.secondary!.text}
                            <ArrowRight className="h-5 w-5" />
                          </Link>
                        </Button>
                      )}
                    </motion.div>
                  )}
                </div>

                {/* Images à droite */}
                <ImageGrid
                  images={currentSlideData.images}
                  badge={currentSlideData.badge}
                  badgePosition="right"
                  colorScheme={currentSlideData.colorScheme}
                />
              </>
            ) : (
              <>
                {/* Images à gauche */}
                <ImageGrid
                  images={currentSlideData.images}
                  badge={currentSlideData.badge}
                  badgePosition="left"
                  colorScheme={currentSlideData.colorScheme}
                />

                {/* Texte à droite */}
                <div className="text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="font-heading mb-8"
                  >
                    {currentSlideData.title}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mb-8 flex justify-center lg:justify-start"
                  >
                    <div
                      className={cn(
                        "h-2 w-32 rounded-full shadow-lg",
                        isBeige
                          ? "bg-gradient-to-r from-[#648528] via-[#a6c96a] to-[#253e0c]"
                          : "bg-gradient-to-r from-[#f1f1e5] via-[#f1f1e5]/80 to-[#f1f1e5]/60"
                      )}
                    ></div>
                  </motion.div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

// Composant pour la grille d'images
interface ImageGridProps {
  images: HeroSlide["images"];
  badge: HeroSlide["badge"];
  badgePosition: "left" | "right";
  colorScheme: "beige" | "green";
}

function ImageGrid({
  images,
  badge,
  badgePosition,
  colorScheme,
}: ImageGridProps) {
  const isBeige = colorScheme === "beige";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
      className="relative"
    >
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-6">
          {images
            .filter(img => img.position.includes("left"))
            .map((image, index) => (
              <motion.div
                key={`left-${index}-${image.position}`}
                custom={image.rotation}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  delay: 0.4 + index * 0.1,
                  duration: 0.6,
                  ease: ANIMATION_CONSTANTS.EASING,
                }}
                className={cn(
                  "relative overflow-hidden rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-105 hover:rotate-0",
                  "ring-opacity-30 ring-2",
                  image.position === "top-left" ? "h-56" : "h-40",
                  isBeige ? "ring-[#648528]/30" : "ring-[#f1f1e5]/30"
                )}
                style={{ transform: `rotate(${image.rotation}deg)` }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t to-transparent",
                    isBeige ? "from-[#648528]/20" : "from-[#253e0c]/20"
                  )}
                ></div>
              </motion.div>
            ))}
        </div>
        <div className="mt-8 space-y-6">
          {images
            .filter(img => img.position.includes("right"))
            .map((image, index) => (
              <motion.div
                key={`right-${index}-${image.position}`}
                custom={image.rotation}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  delay: 0.5 + index * 0.1,
                  duration: 0.6,
                  ease: ANIMATION_CONSTANTS.EASING,
                }}
                className={cn(
                  "relative overflow-hidden rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-105 hover:rotate-0",
                  "ring-opacity-30 ring-2",
                  image.position === "top-right" ? "h-40" : "h-56",
                  isBeige ? "ring-[#648528]/30" : "ring-[#f1f1e5]/30"
                )}
                style={{ transform: `rotate(${image.rotation}deg)` }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t to-transparent",
                    isBeige ? "from-[#a6c96a]/20" : "from-[#253e0c]/20"
                  )}
                ></div>
              </motion.div>
            ))}
        </div>
      </div>

      {/* Badge flottant */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className={cn(
          "absolute rounded-2xl border px-6 py-3 shadow-2xl backdrop-blur-sm",
          badgePosition === "right"
            ? "-right-4 -bottom-4"
            : "-bottom-4 -left-4",
          isBeige
            ? "border-[#648528]/20 bg-[#648528]/90 text-[#f1f1e5]"
            : "border-[#f1f1e5]/20 bg-[#f1f1e5]/90 text-[#253e0c]"
        )}
      >
        <p className="font-body text-sm font-semibold">{badge.title}</p>
        <p
          className={cn(
            "font-body text-xs",
            isBeige ? "text-[#f1f1e5]/80" : "text-[#253e0c]/80"
          )}
        >
          {badge.subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
}
