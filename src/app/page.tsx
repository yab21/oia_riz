"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Award,
  ChevronLeft,
  ChevronRight,
  Users,
  Target,
  Globe,
  Star,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

// Hero Carousel Component
const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Organisation Interprofessionnelle Agricole",
      subtitle: "de la filière Riz",
      description:
        "Structurer, sécuriser et promouvoir le développement durable de la filière riz en Côte d'Ivoire",
      image: "/images/champs-riz.jpg",
      bgGradient: "from-emerald-500/20 via-teal-500/20 to-cyan-500/20",
      textColor: "text-emerald-900",
      accentColor: "text-emerald-600",
    },
    {
      id: 2,
      title: "Qualité & Traçabilité",
      subtitle: "Riz 100% Ivoirien",
      description:
        "Des normes de qualité strictes et une traçabilité complète pour garantir l'excellence de nos produits",
      image: "/images/certification-qualite.jpg",
      bgGradient: "from-amber-500/20 via-orange-500/20 to-red-500/20",
      textColor: "text-amber-900",
      accentColor: "text-amber-600",
    },
    {
      id: 3,
      title: "Innovation & Durabilité",
      subtitle: "Pour un avenir vert",
      description:
        "Adoption de pratiques respectueuses de l'environnement et participation à des programmes expérimentaux",
      image: "/images/producteurs-champs.jpg",
      bgGradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20",
      textColor: "text-green-900",
      accentColor: "text-green-600",
    },
  ];

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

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

  return (
    <section className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-pulse bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-transparent to-white/80" />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 opacity-30"
            style={{
              top: `${20 + ((i * 15) % 60)}%`,
              left: `${10 + ((i * 20) % 80)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Carousel Container */}
      <div className="relative h-full">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0 flex items-center"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].bgGradient}`}
            />

            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                fill
                className="object-cover opacity-20"
                sizes="100vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4">
              <div className="grid min-h-screen grid-cols-1 items-center gap-12 lg:grid-cols-2">
                {/* Text Content */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-center lg:text-left"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6"
                  >
                    <span className="inline-block rounded-full border border-white/30 bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                      OIA RIZ
                    </span>
                  </motion.div>

                  <motion.h1
                    className={`mb-6 text-4xl leading-tight font-bold md:text-5xl lg:text-6xl ${slides[currentSlide].textColor}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  >
                    {slides[currentSlide].title}
                    <span
                      className={`block ${slides[currentSlide].accentColor}`}
                    >
                      {slides[currentSlide].subtitle}
                    </span>
                  </motion.h1>

                  <motion.p
                    className="mb-8 text-lg leading-relaxed text-gray-700 md:text-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  >
                    {slides[currentSlide].description}
                  </motion.p>

                  <motion.div
                    className="flex justify-center lg:justify-start"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                  >
                    <Button
                      asChild
                      size="lg"
                      className="group relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-6 font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/25"
                    >
                      <Link href="/contact" className="flex items-center gap-3">
                        <span>Découvrir nos produits</span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="h-5 w-5" />
                        </motion.div>
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Visual Element */}
                <motion.div
                  className="relative hidden lg:block"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  <div className="relative">
                    {/* Floating Cards */}
                    <motion.div
                      className="absolute -top-10 -left-10 h-32 w-32 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-400 shadow-2xl"
                      animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="flex h-full items-center justify-center">
                        <Target className="h-8 w-8 text-white" />
                      </div>
                    </motion.div>

                    <motion.div
                      className="absolute -right-10 -bottom-10 h-28 w-28 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 shadow-2xl"
                      animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                      }}
                    >
                      <div className="flex h-full items-center justify-center">
                        <Award className="h-6 w-6 text-white" />
                      </div>
                    </motion.div>

                    <motion.div
                      className="absolute top-1/2 -right-5 h-24 w-24 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-400 shadow-2xl"
                      animate={{ y: [0, -15, 0], rotate: [0, 3, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                      }}
                    >
                      <div className="flex h-full items-center justify-center">
                        <Globe className="h-5 w-5 text-white" />
                      </div>
                    </motion.div>

                    {/* Main Image */}
                    <div className="relative mx-auto h-96 w-96">
                      <motion.div
                        className="absolute inset-0 rounded-3xl border border-white/30 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 shadow-2xl backdrop-blur-sm"
                        animate={{ rotate: [0, 2, 0] }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl">
                        <Image
                          src={slides[currentSlide].image}
                          alt={slides[currentSlide].title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="group absolute top-1/2 left-4 z-20 -translate-y-1/2 rounded-full border border-white/30 bg-white/20 p-3 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/30"
        >
          <ChevronLeft className="h-6 w-6 transition-transform group-hover:scale-110" />
        </button>

        <button
          onClick={nextSlide}
          className="group absolute top-1/2 right-4 z-20 -translate-y-1/2 rounded-full border border-white/30 bg-white/20 p-3 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/30"
        >
          <ChevronRight className="h-6 w-6 transition-transform group-hover:scale-110" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentSlide ? 1 : -1);
                setCurrentSlide(index);
              }}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "scale-125 bg-white"
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Enhanced Mission Section
const MissionSection = () => {
  return (
    <section className="relative overflow-hidden bg-white py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_0)] bg-[length:20px_20px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <motion.span
                className="mb-6 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Notre Mission
              </motion.span>

              <motion.h2
                className="mb-6 text-4xl leading-tight font-bold text-gray-900 md:text-5xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Structurer et promouvoir la{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  filière riz
                </span>{" "}
                en Côte d&apos;Ivoire
              </motion.h2>
            </div>

            <motion.p
              className="mb-8 text-lg leading-relaxed text-gray-700"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              L&apos;Organisation Interprofessionnelle Agricole de la filière
              Riz (OIA-RIZ) est une organisation reconnue par les autorités
              ivoiriennes, créée le 22 septembre 2017. Elle regroupe
              l&apos;ensemble des acteurs de la chaîne de valeur rizicole pour
              structurer, sécuriser et promouvoir le développement durable de la
              filière riz.
            </motion.p>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              {[
                {
                  title: "Qualité & Traçabilité",
                  description:
                    "Mise en place de normes, labels et certification",
                  icon: Award,
                },
                {
                  title: "Innovation & Recherche",
                  description: "Participation à des programmes expérimentaux",
                  icon: Sparkles,
                },
                {
                  title: "Durabilité",
                  description:
                    "Pratiques respectueuses de l&apos;environnement",
                  icon: Globe,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-lg"
                  whileHover={{ x: 10 }}
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 transition-transform duration-300 group-hover:scale-110">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 blur-2xl"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/apropos.jpeg"
                  alt="Photos des producteurs et du bureau exécutif"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  className="absolute bottom-6 left-6 rounded-2xl bg-white/90 px-4 py-2 shadow-lg backdrop-blur-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-gray-900">
                      Producteurs & Bureau exécutif
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Organigramme Section
const OrganigrammeSection = () => {
  const [activeLevel, setActiveLevel] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const levels = [
    {
      id: 0,
      title: "ASSEMBLÉE GÉNÉRALE",
      description: "Organe suprême de décision",
      color: "from-red-500 to-red-600",
      icon: Users,
      delay: 0.2,
    },
    {
      id: 1,
      title: "CONSEIL D'ADMINISTRATION",
      description: "Bureau du Conseil d'Administration",
      color: "from-blue-500 to-blue-600",
      icon: Award,
      delay: 0.4,
    },
    {
      id: 2,
      title: "COMMISSAIRE DU GOUVERNEMENT",
      description: "Comité de Conciliation • Commissariat aux Comptes",
      color: "from-green-500 to-green-600",
      icon: Target,
      delay: 0.6,
    },
    {
      id: 3,
      title: "DIRECTION EXÉCUTIVE",
      description: "Secrétariat",
      color: "from-amber-500 to-amber-600",
      icon: Zap,
      delay: 0.8,
    },
    {
      id: 4,
      title: "CHARGÉ DU DÉVELOPPEMENT",
      description: "Responsable Administratif et Financier",
      color: "from-purple-500 to-purple-600",
      icon: Star,
      delay: 1.0,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-32">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[length:20px_20px]" />
        <motion.div
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="mb-6 text-4xl font-bold text-white md:text-5xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Notre Organisation
          </motion.h2>
          <motion.p
            className="mx-auto max-w-3xl text-xl text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Une structure démocratique et participative ancrée dans les réalités
            régionales de la Côte d&apos;Ivoire
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Interactive Organigramme */}
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              {/* Main Organigramme Image */}
              <motion.div
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="relative h-96 w-full lg:h-[500px]">
                  <Image
                    src="/images/organigrame.jpeg"
                    alt="Organigramme OIA RIZ"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                    style={{ objectFit: "contain" }}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                  />

                  {/* Loading state */}
                  {!imageLoaded && !imageError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                      <div className="text-center">
                        <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
                        <p className="text-gray-600">
                          Chargement de l&apos;organigramme...
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error state */}
                  {imageError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                      <div className="p-8 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500">
                          <Users className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="mb-2 text-xl font-bold text-gray-900">
                          Structure Organisationnelle
                        </h3>
                        <p className="text-gray-600">
                          Cliquez sur les niveaux à droite pour explorer notre
                          organisation
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Overlay with gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  className="absolute top-6 left-6 rounded-2xl bg-white/90 px-4 py-2 shadow-lg backdrop-blur-sm"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-gray-900">
                      Structure Organisationnelle
                    </span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-6 -right-6 h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-400 shadow-xl"
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex h-full items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -left-6 h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-400 shadow-xl"
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="flex h-full items-center justify-center">
                  <Award className="h-5 w-5 text-white" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Levels */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {levels.map(level => (
                <motion.div
                  key={level.id}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: level.delay }}
                  viewport={{ once: true }}
                  onClick={() => setActiveLevel(level.id)}
                >
                  <motion.div
                    className={`relative rounded-2xl border p-6 transition-all duration-500 ${
                      activeLevel === level.id
                        ? "scale-105 border-white/30 bg-gradient-to-r from-white/20 to-white/10 shadow-2xl"
                        : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                    }`}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Active Indicator */}
                    {activeLevel === level.id && (
                      <motion.div
                        className="absolute top-1/2 -left-2 h-8 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-emerald-400 to-teal-400"
                        layoutId="activeIndicator"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}

                    <div className="flex items-center gap-4">
                      <motion.div
                        className={`h-12 w-12 rounded-xl bg-gradient-to-br ${level.color} flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110`}
                        whileHover={{ rotate: 5 }}
                      >
                        <level.icon className="h-6 w-6 text-white" />
                      </motion.div>

                      <div className="flex-1">
                        <h3
                          className={`text-lg font-bold transition-colors duration-300 ${
                            activeLevel === level.id
                              ? "text-white"
                              : "text-gray-300"
                          }`}
                        >
                          {level.title}
                        </h3>
                        <p
                          className={`text-sm transition-colors duration-300 ${
                            activeLevel === level.id
                              ? "text-gray-200"
                              : "text-gray-400"
                          }`}
                        >
                          {level.description}
                        </p>
                      </div>

                      <motion.div
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          activeLevel === level.id
                            ? "scale-125 bg-emerald-400"
                            : "bg-gray-500"
                        }`}
                        animate={
                          activeLevel === level.id ? { scale: [1, 1.5, 1] } : {}
                        }
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Actions Section
const ActionsSection = () => {
  const [activeAction, setActiveAction] = useState(0);

  const actions = [
    {
      id: 0,
      title: "Qualité & Traçabilité",
      description:
        "Mise en place de normes, labels, certification pour garantir l'excellence de nos produits",
      icon: Award,
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50",
      image: "/images/certification-qualite.jpg",
      delay: 0.1,
    },
    {
      id: 1,
      title: "Innovation & Recherche",
      description:
        "Participation à des programmes expérimentaux pour améliorer les techniques de production",
      icon: Sparkles,
      color: "from-blue-500 to-indigo-500",
      bgColor: "from-blue-50 to-indigo-50",
      image: "/images/actions-1.jpg",
      delay: 0.2,
    },
    {
      id: 2,
      title: "Information & Transparence",
      description:
        "Production de données économiques sur la filière pour une meilleure visibilité",
      icon: Target,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      image: "/images/actions2-section.jpg",
      delay: 0.3,
    },
    {
      id: 3,
      title: "Formation & Renforcement",
      description:
        "Renforcement des capacités des membres pour une professionnalisation accrue",
      icon: Users,
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50",
      image: "/images/actions3-section.jpg",
      delay: 0.4,
    },
    {
      id: 4,
      title: "Plaidoyer",
      description:
        "Représentation auprès des autorités et partenaires pour défendre les intérêts de la filière",
      icon: Globe,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      image: "/images/actions4-section.jpg",
      delay: 0.5,
    },
    {
      id: 5,
      title: "Durabilité",
      description:
        "Adoption de pratiques respectueuses de l'environnement pour un avenir vert",
      icon: Star,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50",
      image: "/images/producteurs-champs.jpg",
      delay: 0.6,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 py-32">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.03)_1px,transparent_0)] bg-[length:20px_20px]" />
        <motion.div
          className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-emerald-500/10 to-teal-500/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-blue-500/10 to-purple-500/10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.span
            className="mb-6 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Nos Engagements
          </motion.span>

          <motion.h2
            className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Nos Actions
          </motion.h2>
          <motion.p
            className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            Des engagements concrets et innovants pour le développement durable
            de la filière riz en Côte d&apos;Ivoire
          </motion.p>
        </motion.div>

        {/* Featured Action */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-slate-50 shadow-2xl">
            <div className="grid grid-cols-1 gap-0 lg:grid-cols-2">
              {/* Image Section */}
              <motion.div
                className="relative h-80 lg:h-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={actions[activeAction].image}
                  alt={actions[activeAction].title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  className="absolute top-6 left-6 rounded-2xl bg-white/90 px-4 py-2 shadow-lg backdrop-blur-sm"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-sm font-medium text-gray-900">
                      Action Prioritaire
                    </span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Content Section */}
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <motion.div
                  key={activeAction}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    className={`mb-6 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-br p-3 ${actions[activeAction].bgColor}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div
                      className={`h-12 w-12 rounded-xl bg-gradient-to-br ${actions[activeAction].color} flex items-center justify-center shadow-lg`}
                    >
                      {React.createElement(actions[activeAction].icon, {
                        className: "h-6 w-6 text-white",
                      })}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">
                      Action #{activeAction + 1}
                    </span>
                  </motion.div>

                  <h3 className="mb-6 text-3xl leading-tight font-bold text-gray-900 lg:text-4xl">
                    {actions[activeAction].title}
                  </h3>

                  <p className="mb-8 text-lg leading-relaxed text-gray-600">
                    {actions[activeAction].description}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {actions.map(action => (
            <motion.div
              key={action.id}
              className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: action.delay }}
              viewport={{ once: true }}
              onClick={() => setActiveAction(action.id)}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${action.bgColor} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              {/* Card Content */}
              <div className="relative p-8">
                {/* Icon with animated background */}
                <motion.div
                  className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${action.color} shadow-lg`}
                  whileHover={{
                    scale: 1.1,
                    rotate: 5,
                    transition: { duration: 0.2 },
                  }}
                >
                  {React.createElement(action.icon, {
                    className: "h-8 w-8 text-white",
                  })}
                </motion.div>

                {/* Floating elements */}
                <motion.div
                  className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: action.delay * 0.5,
                  }}
                />

                <motion.div
                  className="absolute bottom-4 left-4 h-6 w-6 rounded-full bg-white/10"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: action.delay * 0.3,
                  }}
                />

                {/* Title */}
                <h3 className="mb-4 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-gray-800">
                  {action.title}
                </h3>

                {/* Description */}
                <p className="mb-6 leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
                  {action.description}
                </p>

                {/* Action indicator */}
                <div className="flex items-center justify-between">
                  <motion.div
                    className="flex items-center gap-2 text-sm font-medium text-gray-500"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span>Cliquez pour découvrir</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.div>

                  {/* Active indicator */}
                  {activeAction === action.id && (
                    <motion.div
                      className="h-2 w-2 rounded-full bg-emerald-500"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </div>

                {/* Hover effect overlay */}
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/0 to-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  initial={false}
                />
              </div>

              {/* Border gradient on hover */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(135deg, transparent 0%, transparent 70%, ${action.color.split(" ")[1].replace("to-", "")} 100%)`,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
        >
          <div className="inline-block rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-600 p-1 shadow-2xl">
            <div className="rounded-2xl bg-white px-8 py-6">
              <h3 className="mb-4 text-2xl font-bold text-gray-900">
                Prêt à nous rejoindre ?
              </h3>
              <p className="mx-auto mb-6 max-w-2xl text-gray-600">
                Découvrez comment vous pouvez contribuer au développement de la
                filière riz en Côte d&apos;Ivoire
              </p>
              <div className="flex justify-center">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-6 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/contact" className="flex items-center gap-3">
                    <span>Nous contacter</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Partners Section
const PartnersSection = () => {
  const partners = [
    { name: "MEMINADERPV", logo: "/images/Logo partenaire de OIA/1.png" },
    { name: "ADERIZ", logo: "/images/Logo partenaire de OIA/2.jpg" },
    { name: "FIRCA", logo: "/images/Logo partenaire de OIA/3.webp" },
    { name: "PADFA", logo: "/images/Logo partenaire de OIA/4.png" },
    { name: "GIZ", logo: "/images/Logo partenaire de OIA/5.jpg" },
    { name: "PAWALP", logo: "/images/Logo partenaire de OIA/6.png" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-32">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="mb-6 text-4xl font-bold text-white md:text-5xl"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Ils nous font confiance
          </motion.h2>
          <motion.p
            className="mx-auto max-w-3xl text-xl text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Nous collaborons avec plusieurs institutions nationales et
            internationales
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.div
                className="rounded-2xl border border-white/20 bg-white/10 p-6 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:scale-105 hover:shadow-xl"
                whileHover={{ y: -5, rotateY: 5 }}
              >
                <div className="flex aspect-square items-center justify-center">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={120}
                    height={120}
                    className="h-full w-full object-contain transition-all duration-300 group-hover:scale-110"
                  />
                </div>
                <p className="mt-4 text-center text-sm font-medium text-gray-300">
                  {partner.name}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden font-sans">
      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Mission Section */}
      <MissionSection />

      {/* Organigramme Section */}
      <OrganigrammeSection />

      {/* Actions Section */}
      <ActionsSection />

      {/* Partners Section */}
      <PartnersSection />

      {/* Footer Section */}
      {/* The footer is now global, so it's removed from here */}
    </main>
  );
}
