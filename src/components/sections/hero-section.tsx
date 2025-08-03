"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  staggerContainer,
  fadeInUp,
  scaleOnHover,
} from "@/constants/animations";
import { ArrowRight, Leaf, Star, Users } from "lucide-react";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-50 via-white to-orange-50"
    >
      <motion.div style={{ y }} className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 h-32 w-32 rounded-full bg-green-500/20 blur-xl" />
        <div className="absolute top-40 right-20 h-24 w-24 rounded-full bg-orange-500/20 blur-xl" />
        <div className="absolute bottom-20 left-1/3 h-40 w-40 rounded-full bg-yellow-500/20 blur-xl" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-screen items-center"
      >
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="mx-auto max-w-6xl"
          >
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
              <div className="text-center lg:text-left">
                <motion.div variants={fadeInUp} className="mb-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                    <Leaf className="h-4 w-4" />
                    100% Riz Ivoirien
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeInUp}
                  className="mb-6 text-4xl leading-tight font-bold text-gray-900 md:text-5xl lg:text-6xl"
                >
                  <span className="text-green-600">OIA RIZ</span>
                  <br />
                  <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                    Excellence Agricole
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeInUp}
                  className="mb-8 text-lg text-gray-600 md:text-xl"
                >
                  Organisation Interprofessionnelle Agricole dédiée à la
                  promotion du riz ivoirien de qualité supérieure...
                </motion.p>

                <motion.div
                  variants={fadeInUp}
                  className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
                >
                  <motion.div variants={scaleOnHover} whileHover="hover">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-lg bg-green-600 px-8 py-3 font-medium text-white hover:bg-green-700"
                    >
                      <Link
                        href="/produits"
                        className="inline-flex items-center gap-2"
                      >
                        Découvrir nos produits
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>

                <motion.div
                  variants={fadeInUp}
                  className="mt-12 grid grid-cols-3 gap-6 text-center lg:text-left"
                >
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      500+
                    </div>
                    <div className="text-sm text-gray-600">Producteurs...</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">15</div>
                    <div className="text-sm text-gray-600">Régions...</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">
                      100%
                    </div>
                    <div className="text-sm text-gray-600">Qualité...</div>
                  </div>
                </motion.div>
              </div>

              <div className="relative">
                <motion.div variants={fadeInUp} className="relative z-10">
                  <div className="relative mx-auto h-96 w-96 overflow-hidden rounded-2xl bg-gradient-to-br from-green-400 to-orange-400 shadow-2xl">
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="flex h-full items-center justify-center">
                      <div className="text-center text-white">
                        <div className="mb-4 text-6xl">🌾</div>
                        <div className="text-lg font-medium">Riz Premium</div>
                        <div className="text-sm opacity-90">Côte d'Ivoire</div>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute -top-4 -left-4 rounded-xl bg-white p-4 shadow-lg"
                  >
                    <Star className="h-6 w-6 text-yellow-500" />
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, 10, 0],
                      rotate: [0, -5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1,
                    }}
                    className="absolute -right-4 -bottom-4 rounded-xl bg-white p-4 shadow-lg"
                  >
                    <Users className="h-6 w-6 text-green-500" />
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
