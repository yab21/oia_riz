"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Package,
  Leaf,
  Award,
  CheckCircle,
  Users,
  Shield,
  Factory,
  Wheat,
  ArrowRight,
  LucideIcon,
} from "lucide-react";
import { useState } from "react";

// Types
interface Variety {
  name: string;
  description: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  varieties?: Variety[];
}

interface Commitment {
  title: string;
  description: string;
  icon: LucideIcon;
}

// Composant d'image robuste avec fallback
const ProductImage = ({ src, alt }: { src: string; alt: string }) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSrc, setCurrentSrc] = useState(src);

  // Liste de fallbacks en ordre de priorité
  const fallbackImages = [
    "/images/OIA_RIZ_LOGO.jpg",
    "/images/apropos.jpeg",
    "/images/champs-riz.jpg",
  ];

  const handleImageError = () => {
    console.log(`Image failed to load: ${currentSrc}`);

    // Essayer le fallback suivant
    const currentIndex = fallbackImages.indexOf(currentSrc);
    const nextIndex = currentIndex + 1;

    if (nextIndex < fallbackImages.length) {
      console.log(`Trying fallback: ${fallbackImages[nextIndex]}`);
      setCurrentSrc(fallbackImages[nextIndex]);
    } else {
      console.log("All fallbacks failed, showing error state");
      setImageError(true);
      setIsLoading(false);
    }
  };

  return (
    <div className="relative h-full w-full">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
          <div className="text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
            <p className="mt-2 text-sm text-emerald-600">Chargement...</p>
          </div>
        </div>
      )}

      {imageError ? (
        // État d'erreur avec icône et texte
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
          <div className="p-4 text-center">
            <Package className="mx-auto mb-2 h-16 w-16 text-emerald-400" />
            <p className="text-sm font-medium text-emerald-600">{alt}</p>
            <p className="mt-1 text-xs text-gray-500">Image non disponible</p>
          </div>
        </div>
      ) : (
        <Image
          src={currentSrc}
          alt={alt}
          fill
          className={`object-cover transition-all duration-500 group-hover:scale-110 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
          onLoad={() => {
            console.log(`Image loaded successfully: ${currentSrc}`);
            setIsLoading(false);
          }}
          onError={handleImageError}
          priority={false}
          unoptimized={process.env.NODE_ENV === "production"} // Désactiver l'optimisation en production pour éviter les problèmes
        />
      )}
    </div>
  );
};

// Composant pour les cartes de produits
const ProductCard = ({
  product,
  index,
}: {
  product: Product;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:shadow-2xl"
    whileHover={{
      y: -10,
      scale: 1.02,
      transition: { duration: 0.3 },
    }}
  >
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    {/* Image container */}
    <div className="relative h-64 overflow-hidden rounded-t-3xl">
      <ProductImage src={product.image} alt={product.title} />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Floating elements */}
      <motion.div
        className="absolute right-4 bottom-4 h-8 w-8 rounded-full bg-white/20 backdrop-blur-sm"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay: index * 0.2,
        }}
      />
    </div>

    {/* Content */}
    <div className="relative p-6">
      <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-emerald-800">
        {product.title}
      </h3>

      <p className="mb-4 leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
        {product.description}...
      </p>

      {/* Varieties for paddy rice */}
      {product.varieties && (
        <div className="mb-4">
          <h4 className="mb-2 text-sm font-semibold text-gray-900">
            Variétés disponibles :
          </h4>
          <div className="space-y-2">
            {product.varieties.map((variety: Variety, idx: number) => (
              <motion.div
                key={idx}
                className="flex items-center gap-2 rounded-lg bg-emerald-50 p-2"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {variety.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {variety.description}...
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>

    {/* Hover effect overlay */}
    <motion.div
      className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/0 to-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      initial={false}
    />
  </motion.div>
);

// Composant pour les engagements
const CommitmentCard = ({
  commitment,
  index,
}: {
  commitment: Commitment;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
    whileHover={{
      y: -5,
      scale: 1.02,
      transition: { duration: 0.2 },
    }}
  >
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    <div className="relative">
      <motion.div
        className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg"
        whileHover={{
          scale: 1.1,
          rotate: 5,
          transition: { duration: 0.2 },
        }}
      >
        <commitment.icon className="h-6 w-6 text-white" />
      </motion.div>

      <h3 className="mb-2 text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-emerald-800">
        {commitment.title}
      </h3>

      <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
        {commitment.description}...
      </p>
    </div>

    {/* Floating element */}
    <motion.div
      className="absolute top-2 right-2 h-4 w-4 rounded-full bg-emerald-500/20"
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.3, 0.8, 0.3],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: index * 0.3,
      }}
    />
  </motion.div>
);

export default function ProduitsPage() {
  const produits: Product[] = [
    {
      id: 1,
      title: "Riz local",
      description:
        "OIA-RIZ encourage la production, la transformation et la commercialisation du riz local ivoirien. Nous proposons une diversité de variétés adaptées aux besoins des consommateurs et aux réalités agro-climatiques.",
      image: "/images/riz-varietes/riz-local.png",
      icon: Leaf,
    },
    {
      id: 2,
      title: "Riz paddy (non décortiqué)",
      description:
        "Le riz paddy est la forme brute du riz avant transformation, provenant directement des rizières. Il est principalement cultivé par les producteurs membres d'OIA-RIZ.",
      varieties: [
        {
          name: "NERICA (New Rice for Africa)",
          description:
            "Variétés hybrides à haut rendement adaptées aux zones de savane.",
        },
        {
          name: "WITA 9",
          description:
            "Riz irrigué à haut potentiel, très apprécié pour sa productivité.",
        },
        {
          name: "ORYLUX 6",
          description: "Riz parfumé, apprécié pour sa qualité culinaire.",
        },
        {
          name: "BG90-2",
          description: "Variété traditionnelle utilisée en zones irriguées.",
        },
      ],
      image: "/images/riz-varietes/riz-paddy.png",
      icon: Wheat,
    },
    {
      id: 3,
      title: "Riz blanc usiné (décortiqué)",
      description:
        "Le riz blanc usiné est transformé localement par les unités de décorticage de l'organisation. Il est prêt à la consommation et répond aux standards de qualité croissants...",
      image: "/images/riz-varietes/riz-blanc.png",
      icon: Factory,
    },
    {
      id: 4,
      title: "Riz étuvé (parboiled)",
      description:
        "Le riz étuvé est traité à la vapeur avant le décorticage. Ce processus permet de mieux préserver les nutriments. Il est plus résistant à la cuisson et très apprécié...",
      image: "/images/riz-varietes/riz-etuve.png",
      icon: Package,
    },
  ];

  const engagements: Commitment[] = [
    {
      title: "Sélection rigoureuse des semences",
      description:
        "Nous sélectionnons uniquement les meilleures semences pour garantir la qualité de nos produits.",
      icon: CheckCircle,
    },
    {
      title: "Formation des producteurs",
      description:
        "Nos producteurs bénéficient de formations continues pour optimiser leurs techniques de production.",
      icon: Users,
    },
    {
      title: "Contrôle qualité en transformation",
      description:
        "Chaque étape de transformation est rigoureusement contrôlée pour maintenir nos standards de qualité.",
      icon: Shield,
    },
    {
      title: "Traçabilité complète",
      description:
        "Nous garantissons une traçabilité complète de nos produits, de la semence à l'assiette.",
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 py-32 min-h-[60vh] text-white">
        {/* Image de fond */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/nos_produits.jpg"
            alt="Nos produits de riz"
            fill
            className="object-cover opacity-30"
          />
        </div>
        {/* Animated background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-white/5 blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <Package className="h-10 w-10" />
            </motion.div>

            <motion.h1
              className="mb-6 text-5xl font-bold md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Nos Produits
            </motion.h1>

            <motion.p
              className="text-xl leading-relaxed text-white/90 md:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Découvrez notre gamme complète de riz ivoirien de qualité, cultivé
              et transformé selon les plus hauts standards.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl text-center"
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
              Qualité garantie
            </motion.span>

            <motion.h2
              className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Riz Ivoirien de{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Qualité Premium
              </span>
            </motion.h2>

            <motion.p
              className="text-xl leading-relaxed text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              OIA-RIZ s&apos;engage à promouvoir un riz local compétitif,
              traçable et durable, répondant aux attentes des consommateurs
              ivoiriens et aux standards internationaux.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produits" className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Nos produits
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {produits.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Commitments Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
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
              Nos engagements
            </motion.span>

            <motion.h2
              className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Qualité garantie
            </motion.h2>

            <motion.p
              className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Nous nous engageons à maintenir les plus hauts standards de
              qualité à chaque étape de notre processus de production.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {engagements.map((commitment, index) => (
              <CommitmentCard
                key={index}
                commitment={commitment}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 to-teal-600 py-16">
        {/* Image de fond */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/slide/closeup-rows-rice-plants-vast-field.jpg"
            alt="Rangées de plants de riz dans un vaste champ"
            fill
            className="object-cover opacity-25"
          />
        </div>
        <div className="container relative z-10 mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="mb-6 text-4xl font-bold md:text-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Prêt à découvrir nos produits ?
            </motion.h2>

            <motion.p
              className="mb-8 text-xl leading-relaxed text-white/90"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Contactez-nous pour en savoir plus sur nos produits et services.
            </motion.p>

            <motion.div
              className="relative z-20 flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <Button
                asChild
                size="lg"
                className="group relative z-30 overflow-hidden rounded-full bg-white px-8 py-6 font-semibold text-emerald-600 shadow-2xl transition-all duration-300 hover:bg-gray-50 hover:shadow-xl"
              >
                <Link href="/contact" className="flex items-center gap-3">
                  <span>Nous contacter</span>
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
        </div>
      </section>
    </div>
  );
}
