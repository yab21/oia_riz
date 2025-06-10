"use client";

import { useState, useRef, MouseEvent } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageZoomProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  zoomScale?: number;
  lensSize?: number;
}

export function ImageZoom({
  src,
  alt,
  width = 500,
  height = 500,
  className,
  zoomScale = 2.5,
  lensSize = 150,
}: ImageZoomProps) {
  const [isZooming, setIsZooming] = useState(false);
  const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
  const [backgroundPosition, setBackgroundPosition] = useState("0% 0%");
  const imageRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Position de la loupe
    const lensX = x - lensSize / 2;
    const lensY = y - lensSize / 2;

    // Limiter la loupe aux bords de l'image
    const maxX = rect.width - lensSize;
    const maxY = rect.height - lensSize;
    const clampedX = Math.max(0, Math.min(lensX, maxX));
    const clampedY = Math.max(0, Math.min(lensY, maxY));

    setLensPosition({ x: clampedX, y: clampedY });

    // Position du background pour l'effet zoom
    const backgroundX = (x / rect.width) * 100;
    const backgroundY = (y / rect.height) * 100;
    setBackgroundPosition(`${backgroundX}% ${backgroundY}%`);
  };

  const handleMouseEnter = () => {
    setIsZooming(true);
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
  };

  return (
    <div
      ref={imageRef}
      className={cn("relative cursor-zoom-in overflow-hidden", className)}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ width, height }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-300 hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />

      {/* Loupe de zoom */}
      {isZooming && (
        <div
          className="pointer-events-none absolute border-2 border-white shadow-lg"
          style={{
            width: lensSize,
            height: lensSize,
            left: lensPosition.x,
            top: lensPosition.y,
            borderRadius: "50%",
            backgroundImage: `url(${src})`,
            backgroundSize: `${width * zoomScale}px ${height * zoomScale}px`,
            backgroundPosition: backgroundPosition,
            backgroundRepeat: "no-repeat",
            boxShadow:
              "0 0 20px rgba(0,0,0,0.3), inset 0 0 20px rgba(0,0,0,0.2)",
          }}
        />
      )}

      {/* Overlay pour indiquer la zone zoomée */}
      {isZooming && (
        <div
          className="pointer-events-none absolute bg-white/20 backdrop-blur-[1px]"
          style={{
            width: lensSize,
            height: lensSize,
            left: lensPosition.x,
            top: lensPosition.y,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.8)",
          }}
        />
      )}
    </div>
  );
}
