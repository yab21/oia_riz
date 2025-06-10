"use client";

import React from "react";
import { useLinkStatus } from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Indicateur de loading pour les liens de navigation
export function LoadingIndicator({ className }: { className?: string }) {
  const { pending } = useLinkStatus();

  if (!pending) return null;

  return (
    <div
      role="status"
      aria-label="Chargement en cours"
      className={cn("inline-flex items-center justify-center", className)}
    >
      <Loader2 className="text-primary h-4 w-4 animate-spin" />
      <span className="sr-only">Chargement en cours...</span>
    </div>
  );
}

// Indicateur pour les boutons avec état de chargement
interface ButtonLoadingIndicatorProps {
  isLoading: boolean;
  children: React.ReactNode;
  loadingText?: string;
  className?: string;
}

export function ButtonLoadingIndicator({
  isLoading,
  children,
  loadingText = "Chargement...",
  className,
}: ButtonLoadingIndicatorProps) {
  return (
    <div
      className={cn("inline-flex items-center justify-center gap-2", className)}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      <span>{isLoading ? loadingText : children}</span>
    </div>
  );
}

// Indicateur de loading pour les pages
interface PageLoadingIndicatorProps {
  message?: string;
  className?: string;
}

export function PageLoadingIndicator({
  message = "Chargement de la page...",
  className,
}: PageLoadingIndicatorProps) {
  return (
    <div
      className={cn(
        "flex min-h-[400px] flex-col items-center justify-center space-y-4",
        className
      )}
    >
      <div className="relative">
        <div className="border-muted h-12 w-12 rounded-full border-4" />
        <div className="border-primary absolute top-0 left-0 h-12 w-12 animate-spin rounded-full border-4 border-t-transparent" />
      </div>
      <p className="text-muted-foreground text-sm">{message}</p>
    </div>
  );
}

// Indicateur de loading plein écran
interface FullscreenLoadingIndicatorProps {
  message?: string;
  showLogo?: boolean;
}

export function FullscreenLoadingIndicator({
  message = "Chargement...",
  showLogo = true,
}: FullscreenLoadingIndicatorProps) {
  return (
    <div className="bg-background/80 fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-6">
        {showLogo && (
          <div className="flex items-center space-x-2">
            <div className="bg-primary h-8 w-8 rounded" />
            <span className="text-primary text-xl font-bold">OIA RIZ</span>
          </div>
        )}

        <div className="relative">
          <div className="border-muted h-16 w-16 rounded-full border-4" />
          <div className="border-primary absolute top-0 left-0 h-16 w-16 animate-spin rounded-full border-4 border-t-transparent" />
        </div>

        <p className="text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

// Hook personnalisé pour gérer les états de loading
export function useLoadingState(initialState = false) {
  const [isLoading, setIsLoading] = React.useState(initialState);

  const startLoading = React.useCallback(() => setIsLoading(true), []);
  const stopLoading = React.useCallback(() => setIsLoading(false), []);
  const toggleLoading = React.useCallback(
    () => setIsLoading(prev => !prev),
    []
  );

  return {
    isLoading,
    startLoading,
    stopLoading,
    toggleLoading,
    setIsLoading,
  };
}

// Wrapper pour les composants avec loading automatique
interface LoadingWrapperProps {
  isLoading: boolean;
  fallback?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function LoadingWrapper({
  isLoading,
  fallback,
  children,
  className,
}: LoadingWrapperProps) {
  if (isLoading) {
    return (
      <div className={className}>{fallback || <PageLoadingIndicator />}</div>
    );
  }

  return <>{children}</>;
}
