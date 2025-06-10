"use client";

import { motion, MotionProps } from "framer-motion";
import { ANIMATION_CONSTANTS } from "@/constants/animations";

interface MotionWrapperProps extends MotionProps {
  children: React.ReactNode;
  reduceMotion?: boolean;
}

export function MotionWrapper({
  children,
  reduceMotion = false,
  ...motionProps
}: MotionWrapperProps) {
  // Respect user's motion preferences
  if (reduceMotion && typeof window !== "undefined") {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return <div>{children}</div>;
    }
  }

  return <motion.div {...motionProps}>{children}</motion.div>;
}
