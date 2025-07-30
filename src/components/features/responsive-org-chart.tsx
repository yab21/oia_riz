"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { useBreakpoint } from "@/hooks/use-media-query";
import { motion, useReducedMotion } from "framer-motion";

// Dynamic imports for better performance avec preload
const InteractiveOrgChart = dynamic(
  () =>
    import("./interactive-org-chart").then(mod => ({ default: mod.default })),
  {
    loading: () => <OrgChartSkeleton />,
    ssr: false,
  }
);

const MobileOrgChart = dynamic(
  () => import("./mobile-org-chart").then(mod => ({ default: mod.default })),
  {
    loading: () => <MobileOrgChartSkeleton />,
    ssr: false,
  }
);

function OrgChartSkeleton() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-6 w-48 animate-pulse rounded bg-gray-300" />
            <div className="h-4 w-64 animate-pulse rounded bg-gray-300" />
          </div>
          <div className="h-12 w-12 animate-pulse rounded-full bg-gray-300" />
        </div>
      </div>

      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="rounded-lg border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-8 w-8 animate-pulse rounded-full bg-gray-300" />
            <div className="h-6 w-32 animate-pulse rounded bg-gray-300" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="rounded-lg border p-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 animate-pulse rounded-full bg-gray-300" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 animate-pulse rounded bg-gray-300" />
                    <div className="h-3 w-32 animate-pulse rounded bg-gray-300" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MobileOrgChartSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-gray-100 p-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-4 w-32 animate-pulse rounded bg-gray-300" />
            <div className="h-3 w-24 animate-pulse rounded bg-gray-300" />
          </div>
          <div className="h-10 w-10 animate-pulse rounded-full bg-gray-300" />
        </div>
      </div>

      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 animate-pulse rounded-full bg-gray-300" />
              <div className="space-y-1">
                <div className="h-4 w-24 animate-pulse rounded bg-gray-300" />
                <div className="h-3 w-16 animate-pulse rounded bg-gray-300" />
              </div>
            </div>
            <div className="h-5 w-5 animate-pulse rounded bg-gray-300" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ResponsiveOrgChart() {
  const { isMobile, isDesktop } = useBreakpoint();
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Memoization pour éviter les re-renders inutiles
  const ChartComponent = useMemo(() => {
    if (!mounted) return null;
    return isMobile ? MobileOrgChart : InteractiveOrgChart;
  }, [mounted, isMobile]);

  // Éviter l'hydration mismatch
  if (!mounted) {
    return <OrgChartSkeleton />;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.3,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <motion.div
      className="w-full"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {ChartComponent && <ChartComponent />}
    </motion.div>
  );
}
