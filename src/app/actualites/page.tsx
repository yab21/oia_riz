"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  ArrowRight,
  Star,
  Award,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Composant pour les cartes d'actualités
const NewsCard = ({
  title,
  date,
  location,
  description,
  highlights,
  conclusion,
  images,
  delay = 0,
}: {
  title: string;
  date: string;
  location: string;
  description: string;
  highlights: string[];
  conclusion: string;
  images: string[];
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-green-50 to-emerald-50 p-8 shadow-xl transition-all duration-500 hover:shadow-2xl"
  >
    {/* Effet de brillance au survol */}
    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

    <div className="relative z-10">
      {/* Header avec badge */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.2 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-2 text-white shadow-lg"
        >
          <Star className="h-4 w-4" />
          <span className="font-semibold">Événement majeur</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: delay + 0.3 }}
          className="mb-6 text-3xl font-bold text-gray-800 lg:text-4xl"
        >
          {title}
        </motion.h2>
      </div>

      {/* Layout 2 colonnes */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Contenu textuel */}
        <div className="space-y-8">
          {/* Date et lieu avec design moderne */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: delay + 0.4 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-green-100 to-emerald-100 p-4 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Date</p>
                <p className="font-bold text-green-700">{date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-100 to-cyan-100 p-4 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Lieu</p>
                <p className="font-bold text-blue-700">{location}</p>
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: delay + 0.5 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-gray-800">Description</h3>
            <p className="leading-relaxed text-gray-600">{description}</p>
          </motion.div>

          {/* Points clés avec design amélioré */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: delay + 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-gray-800">
              Au cœur de cette session :
            </h3>
            <div className="space-y-3">
              {highlights.map((highlight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: delay + 0.7 + idx * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 rounded-2xl bg-gradient-to-r from-white to-green-50 p-4 shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
                    <Award className="h-4 w-4 text-white" />
                  </div>
                  <span className="leading-relaxed font-medium text-gray-700">
                    {highlight}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Conclusion avec design élégant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: delay + 0.8 }}
            className="rounded-2xl bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 p-6 shadow-lg"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h4 className="text-lg font-bold text-gray-800">Conclusion</h4>
            </div>
            <p className="leading-relaxed text-gray-700">{conclusion}</p>
          </motion.div>
        </div>

        {/* Galerie photos avec design moderne */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: delay + 0.9 }}
          className="space-y-6"
        >
          {/* Grille de photos */}
          <div className="grid grid-cols-2 gap-4">
            {/* Photo 1 - Poignée de main */}
            <motion.div
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="group relative h-48 overflow-hidden rounded-2xl shadow-xl transition-all duration-500"
            >
              <Image
                src={images[0]}
                alt="Poignée de main lors de l'Assemblée Générale"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="text-xs font-semibold">Poignée de main</p>
              </div>
            </motion.div>

            {/* Photo 2 - Présentation */}
            <motion.div
              whileHover={{ scale: 1.05, rotateY: -5 }}
              className="group relative h-48 overflow-hidden rounded-2xl shadow-xl transition-all duration-500"
            >
              <Image
                src={images[1]}
                alt="Présentation lors de l'Assemblée Générale"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="text-xs font-semibold">Présentation</p>
              </div>
            </motion.div>
          </div>

          {/* Photo 3 - Groupe principal */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="group relative h-64 overflow-hidden rounded-2xl shadow-xl transition-all duration-500"
          >
            <Image
              src={images[2]}
              alt="Photo de groupe de l'Assemblée Générale OIA-RIZ"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Users className="h-4 w-4" />
                </div>
                <p className="text-sm font-bold">Assemblée Générale OIA-RIZ</p>
              </div>
              <p className="text-xs opacity-90">
                19-22 janvier 2022, Yamoussoukro
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </motion.div>
);

export default function ActualitesPage() {
  const actualites = [
    {
      id: 1,
      title: "Assemblée générale de l'OIA-RIZ",
      date: "Du 19 au 22 janvier 2022",
      location: "Hôtel des Parlementaires, Yamoussoukro",
      description:
        "L'Organisation Interprofessionnelle Agricole de la filière Riz (OIA-RIZ) a tenu son Assemblée Générale annuelle à Yamoussoukro, réunissant les représentants des producteurs, transformateurs et distributeurs.",
      highlights: [
        "L'élection des nouveaux membres du Conseil d'Administration.",
        "Le renouvellement du Président de l'OIA-RIZ, désormais confié à Monsieur Diabaté Mory.",
      ],
      conclusion:
        "Cette session s'est déroulée dans une atmosphère conviviale et constructive, avec l'engagement renouvelé des membres pour une filière riz structurée, compétitive et durable. De nombreuses figures du secteur ont participé à cet événement majeur.",
      images: [
        "/images/Photos_article_du_blog/a2.jpg",
        "/images/Photos_article_du_blog/a3.jpg",
        "/images/Photos_article_du_blog/a1.jpg",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Hero Section avec animations */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800 py-32 min-h-[60vh]">
        {/* Image de fond */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/actualites.jpg"
            alt="Actualités OIA RIZ"
            fill
            className="object-cover opacity-30"
          />
        </div>
        {/* Éléments flottants animés */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 h-20 w-20 rounded-full bg-white/10 blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-40 right-20 h-32 w-32 rounded-full bg-white/5 blur-xl"
        />

        <div className="relative container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Calendar className="h-10 w-10 text-white" />
            </motion.div>

            <motion.h1
              className="mb-6 text-5xl font-bold text-white md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Actualités
            </motion.h1>

            <motion.p
              className="mx-auto max-w-3xl text-xl leading-relaxed text-green-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Découvrez les événements majeurs, les rencontres et les nouvelles
              importantes de l'Organisation Interprofessionnelle Agricole de la
              filière Riz.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Section Introduction */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Clock className="h-8 w-8 text-white" />
            </motion.div>

            <motion.h2
              className="mb-6 text-3xl font-bold text-gray-800 md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Restez informés de nos activités
            </motion.h2>

            <motion.p
              className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Cette section vous communique les événements majeurs de
              l'organisation tels que les réunions, forums et visites
              importantes qui marquent le développement de la filière riz en
              Côte d'Ivoire.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Section Actualités */}
      <section className="bg-gradient-to-br from-white to-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            {actualites.map((actualite, index) => (
              <NewsCard
                key={actualite.id}
                title={actualite.title}
                date={actualite.date}
                location={actualite.location}
                description={actualite.description}
                highlights={actualite.highlights}
                conclusion={actualite.conclusion}
                images={actualite.images}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section Call to Action */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-8 text-4xl font-bold">Restez connecté</h2>
            <p className="mx-auto mb-12 max-w-2xl text-xl text-gray-300">
              Suivez nos actualités et événements pour ne manquer aucune
              information importante sur le développement de la filière riz en
              Côte d'Ivoire.
            </p>

            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button
                asChild
                className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:from-green-700 hover:to-emerald-700 hover:shadow-lg"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  <ArrowRight className="h-5 w-5" />
                  Nous contacter
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
