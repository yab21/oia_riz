"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ProductImage } from "@/types/oia";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ZoomIn, Expand, ChevronLeft, ChevronRight, X } from "lucide-react";

// Dynamic import pour éviter les erreurs SSR
const ImageGallery = dynamic(() => import("react-image-gallery"), {
  ssr: false,
  loading: () => <ImageGallerySkeleton />,
});

interface ProductImageGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const [isClient, setIsClient] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  // const [showLightbox, setShowLightbox] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Trier les images par ordre et mettre l'image principale en premier
  const sortedImages = [...images].sort((a, b) => {
    if (a.isPrimary && !b.isPrimary) return -1;
    if (!a.isPrimary && b.isPrimary) return 1;
    return a.order - b.order;
  });

  // Préparer les images pour react-image-gallery
  const galleryImages = sortedImages.map(image => ({
    original: image.url,
    thumbnail: image.url,
    originalAlt: image.alt,
    thumbnailAlt: image.alt,
    description: image.alt,
  }));

  if (!isClient) {
    return <ImageGallerySkeleton />;
  }

  if (sortedImages.length === 0) {
    return (
      <Card className="flex aspect-square items-center justify-center bg-gradient-to-br from-green-100 to-orange-100">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white">
            <ZoomIn className="h-12 w-12 text-green-400" />
          </div>
          <h3 className="mb-2 text-lg font-medium text-gray-700">
            Images à venir
          </h3>
          <p className="text-sm text-gray-500">
            Les images de {productName} seront bientôt disponibles
          </p>
        </div>
      </Card>
    );
  }

  if (sortedImages.length === 1) {
    return (
      <Card className="overflow-hidden">
        <Dialog>
          <DialogTrigger asChild>
            <div className="group relative aspect-square cursor-zoom-in">
              <Image
                src={sortedImages[0].url}
                alt={sortedImages[0].alt}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="rounded-full bg-white/90 p-3 shadow-lg backdrop-blur-sm">
                  <ZoomIn className="h-6 w-6 text-gray-700" />
                </div>
              </div>
              <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white/90 backdrop-blur-sm"
                >
                  <Expand className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-4xl p-0">
            <div className="relative">
              <Image
                src={sortedImages[0].url}
                alt={sortedImages[0].alt}
                width={800}
                height={600}
                className="h-auto w-full object-contain"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
              <div className="absolute bottom-4 left-4 rounded-lg bg-black/70 px-3 py-2 text-white backdrop-blur-sm">
                <p className="text-sm font-medium">{sortedImages[0].alt}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Gallery */}
      <Card className="overflow-hidden">
        <div className="product-image-gallery">
          <ImageGallery
            items={galleryImages}
            showThumbnails={true}
            showFullscreenButton={true}
            showPlayButton={false}
            showBullets={false}
            showNav={true}
            thumbnailPosition="bottom"
            slideDuration={300}
            slideInterval={5000}
            onSlide={index => setCurrentIndex(index)}
            renderLeftNav={(onClick, disabled) => (
              <Button
                onClick={onClick}
                disabled={disabled}
                className="absolute top-1/2 left-4 z-10 -translate-y-1/2 transform bg-white/90 text-gray-700 shadow-lg hover:bg-white"
                size="sm"
                variant="secondary"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
            renderRightNav={(onClick, disabled) => (
              <Button
                onClick={onClick}
                disabled={disabled}
                className="absolute top-1/2 right-4 z-10 -translate-y-1/2 transform bg-white/90 text-gray-700 shadow-lg hover:bg-white"
                size="sm"
                variant="secondary"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
            renderFullscreenButton={onClick => (
              <Button
                onClick={onClick}
                className="absolute top-4 right-4 z-10 bg-white/90 text-gray-700 shadow-lg hover:bg-white"
                size="sm"
                variant="secondary"
              >
                <Expand className="h-4 w-4" />
              </Button>
            )}
          />
        </div>
      </Card>

      {/* Image Info */}
      <div className="text-center">
        <p className="text-sm text-gray-600">
          Image {currentIndex + 1} sur {sortedImages.length}
        </p>
        {sortedImages[currentIndex]?.alt && (
          <p className="mt-1 text-xs text-gray-500">
            {sortedImages[currentIndex].alt}
          </p>
        )}
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        .product-image-gallery .image-gallery {
          border-radius: 0.5rem;
          overflow: hidden;
        }

        .product-image-gallery .image-gallery-slide img {
          border-radius: 0;
          max-height: 500px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-image-gallery .image-gallery-slide:hover img {
          transform: scale(1.05);
        }

        .product-image-gallery .image-gallery-thumbnail {
          border: 2px solid transparent;
          border-radius: 0.375rem;
          overflow: hidden;
          transition: all 0.2s ease;
        }

        .product-image-gallery .image-gallery-thumbnail:hover {
          border-color: #16a34a;
        }

        .product-image-gallery .image-gallery-thumbnail.active {
          border-color: #16a34a;
          box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.2);
        }

        .product-image-gallery .image-gallery-thumbnail img {
          border-radius: 0.25rem;
        }

        .product-image-gallery .image-gallery-thumbnails {
          padding: 1rem 0 0 0;
        }

        .product-image-gallery .image-gallery-fullscreen-button,
        .product-image-gallery .image-gallery-left-nav,
        .product-image-gallery .image-gallery-right-nav {
          display: none;
        }
      `}</style>
    </div>
  );
}

function ImageGallerySkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-square animate-pulse bg-gray-200" />
      <div className="space-y-2 p-4">
        <div className="flex gap-2">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-16 w-16 animate-pulse rounded bg-gray-200"
            />
          ))}
        </div>
      </div>
    </Card>
  );
}
