"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Download,
  FileText,
  Users,
  Building2,
  Handshake,
  Leaf,
  BookOpen,
  MessageSquare,
  Shield,
  Target,
  Globe,
  TrendingUp,
  Star,
  Zap,
  Lightbulb,
} from "lucide-react";

// Composant pour les documents téléchargeables
const DocumentCard = ({
  title,
  description,
  icon: Icon,
  href,
  delay = 0,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -8, scale: 1.02 }}
    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-green-50 to-emerald-50 p-8 shadow-xl transition-all duration-300 hover:shadow-2xl"
  >
    {/* Effet de brillance au survol */}
    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

    <div className="relative z-10">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
        <Icon className="h-8 w-8 text-white" />
      </div>

      <h3 className="mb-3 text-xl font-bold text-gray-800">{title}</h3>
      <p className="mb-6 leading-relaxed text-gray-600">{description}</p>

      <Button
        asChild
        className="w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 py-3 font-semibold text-white transition-all duration-300 hover:from-green-700 hover:to-emerald-700 hover:shadow-lg"
      >
        <a
          href={href}
          download
          className="flex items-center justify-center gap-2"
        >
          <Download className="h-5 w-5" />
          Télécharger
        </a>
      </Button>
    </div>
  </motion.div>
);

// Composant pour les objectifs avec design moderne
const ObjectiveCard = ({
  number,
  title,
  description,
  icon: Icon,
  delay = 0,
}: {
  number: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -10, scale: 1.05 }}
    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-green-50 p-8 shadow-xl transition-all duration-500 hover:shadow-2xl"
  >
    {/* Cercle de fond animé */}
    <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br from-green-200 to-emerald-300 opacity-20 transition-opacity duration-500 group-hover:opacity-30" />

    <div className="relative z-10">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600 text-lg font-bold text-white shadow-lg">
          {number}
        </div>
        <Icon className="h-8 w-8 text-green-600" />
      </div>

      <h3 className="mb-3 text-lg font-bold text-gray-800">{title}</h3>
      <p className="leading-relaxed text-gray-600">{description}</p>
    </div>
  </motion.div>
);

// Composant pour les engagements avec design élégant
const CommitmentCard = ({
  title,
  description,
  icon: Icon,
  delay = 0,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, rotateY: -15 }}
    whileInView={{ opacity: 1, rotateY: 0 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ rotateY: 5, scale: 1.03 }}
    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white via-blue-50 to-cyan-50 p-8 shadow-xl transition-all duration-500 hover:shadow-2xl"
  >
    {/* Effet de bordure animée */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-20" />

    <div className="relative z-10">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg transition-shadow duration-300 group-hover:shadow-xl">
        <Icon className="h-8 w-8 text-white" />
      </div>

      <h3 className="mb-4 text-xl font-bold text-gray-800">{title}</h3>
      <p className="leading-relaxed text-gray-600">{description}</p>
    </div>
  </motion.div>
);

// Composant pour les partenaires avec effet de survol élégant
const PartnerCard = ({
  name,
  logo,
  delay = 0,
}: {
  name: string;
  logo: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -8, scale: 1.05 }}
    className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl"
  >
    {/* Effet de fond au survol */}
    <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    <div className="relative z-10 flex h-24 items-center justify-center">
      <Image
        src={logo}
        alt={name}
        width={120}
        height={80}
        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
      />
    </div>

    <div className="mt-4 text-center">
      <h3 className="font-semibold text-gray-800">{name}</h3>
    </div>
  </motion.div>
);

export default function AProposPage() {
  const objectives = [
    {
      number: 1,
      title: "Améliorer la compétitivité",
      description:
        "Améliorer la compétitivité et la qualité du riz ivoirien sur les marchés national et international.",
      icon: TrendingUp,
    },
    {
      number: 2,
      title: "Structurer la filière",
      description:
        "Structurer et sécuriser la filière riz pour un développement durable et équitable.",
      icon: Building2,
    },
    {
      number: 3,
      title: "Promouvoir le riz",
      description:
        "Promouvoir la consommation du riz ivoirien auprès des consommateurs nationaux.",
      icon: Globe,
    },
    {
      number: 4,
      title: "Représenter les membres",
      description:
        "Représenter les membres auprès des pouvoirs publics et des partenaires.",
      icon: Users,
    },
    {
      number: 5,
      title: "Développer la recherche",
      description:
        "Développer la recherche et l'innovation dans la filière riz.",
      icon: Lightbulb,
    },
  ];

  const commitments = [
    {
      title: "Qualité & traçabilité",
      description:
        "Nous nous engageons à garantir la qualité et la traçabilité de nos produits du champ à l'assiette.",
      icon: Shield,
    },
    {
      title: "Innovation & recherche",
      description:
        "Nous investissons dans l'innovation et la recherche pour améliorer constamment nos pratiques.",
      icon: Zap,
    },
    {
      title: "Durabilité",
      description:
        "Nous promouvons des pratiques agricoles durables pour préserver l'environnement.",
      icon: Leaf,
    },
    {
      title: "Formation",
      description:
        "Nous formons nos membres aux meilleures pratiques agricoles et technologiques.",
      icon: BookOpen,
    },
    {
      title: "Collaboration",
      description:
        "Nous collaborons avec tous les acteurs de la filière pour un développement harmonieux.",
      icon: Handshake,
    },
    {
      title: "Excellence",
      description:
        "Nous visons l'excellence dans tous nos domaines d'activité.",
      icon: Star,
    },
  ];

  const partners = [
    { name: "MEMINADERPY", logo: "/images/Logo partenaire de OIA/1.png" },
    { name: "ADERIZ", logo: "/images/Logo partenaire de OIA/2.jpg" },
    { name: "FIRCA", logo: "/images/Logo partenaire de OIA/3.webp" },
    { name: "PADFA", logo: "/images/Logo partenaire de OIA/4.png" },
    { name: "GIZ", logo: "/images/Logo partenaire de OIA/5.jpg" },
    { name: "PAWALP", logo: "/images/Logo partenaire de OIA/6.png" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Section Hero avec animation de fond */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-emerald-700 to-teal-800 py-32 min-h-[60vh]">
        {/* Image de fond */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/slide/close-up-selective-focus-farmer-hands-holding-rice-grains.jpg"
            alt="Mains tenant des grains de riz"
            fill
            className="object-cover opacity-50"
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
            <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Building2 className="h-8 w-8 text-white" />
            </div>

            <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl">
              Qui sommes-nous ?
            </h1>

            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-green-100">
              L&apos;Organisation Interprofessionnelle Agricole de la filière
              Riz (OIA-RIZ) œuvre pour le développement durable de la filière
              riz en Côte d&apos;Ivoire.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section Qui sommes-nous */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid items-center gap-16 lg:grid-cols-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <motion.h2
                className="relative mb-8 text-4xl font-bold text-gray-800"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Qui sommes-nous ?
                <div className="absolute bottom-0 left-0 h-1 w-24 rounded-full bg-gradient-to-r from-green-500 to-emerald-600" />
              </motion.h2>

              <motion.div
                className="space-y-6 text-lg leading-relaxed text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p>
                  L&apos;Organisation Interprofessionnelle Agricole de la
                  filière Riz (OIA-RIZ) est une organisation créée le 22
                  septembre 2017 pour unir tous les acteurs de la filière riz en
                  Côte d&apos;Ivoire.
                </p>
                <p>
                  Nous rassemblons les producteurs, transformateurs et
                  distributeurs pour structurer, sécuriser et promouvoir le
                  développement durable de la filière riz.
                </p>
              </motion.div>
            </div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/slide/farmer-harvesting-rice-field-sunny-day-rural-countryside.jpg"
                  alt="Agriculteur récoltant le riz dans un champ ensoleillé"
                  width={600}
                  height={400}
                  className="h-auto w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              <motion.div
                className="absolute -bottom-8 -left-8 rounded-2xl bg-white p-6 shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-emerald-600">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    Notre mission
                  </h3>
                </div>
                <p className="text-gray-600">
                  Développer durablement la filière riz ivoirienne pour assurer
                  la sécurité alimentaire et la prospérité économique.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section Objectifs avec design moderne */}
      <section className="bg-gradient-to-br from-white to-green-50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-4xl font-bold text-gray-800">
              Nos objectifs
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Des ambitions claires pour le développement de la filière riz.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {objectives.map((objective, index) => (
              <ObjectiveCard
                key={index}
                number={objective.number}
                title={objective.title}
                description={objective.description}
                icon={objective.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section Fonctionnement avec organigramme */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid items-center gap-16 lg:grid-cols-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <motion.h2
                className="relative mb-8 text-4xl font-bold text-gray-800"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Notre fonctionnement
                <div className="absolute bottom-0 left-0 h-1 w-24 rounded-full bg-gradient-to-r from-green-500 to-emerald-600" />
              </motion.h2>

              <motion.p
                className="mb-8 text-xl leading-relaxed text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Une structure organisée pour une efficacité maximale
              </motion.p>

              <motion.div
                className="space-y-6 text-lg leading-relaxed text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <p>
                  OIA-RIZ est organisée en collèges par profession (producteurs,
                  transformateurs, distributeurs) qui participent activement aux
                  décisions stratégiques.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="font-semibold">
                      L&apos;Assemblée Générale
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="font-semibold">
                      Le Conseil d&apos;Administration
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="font-semibold">
                      La Direction Exécutive
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-2xl">
                <div className="pt-12">
                  <Image
                    src="/images/structure_organi.jpeg"
                    alt="Organigramme OIA RIZ"
                    width={500}
                    height={400}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Section Engagements avec design élégant */}
      <section className="bg-gradient-to-br from-blue-50 to-cyan-50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-4xl font-bold text-gray-800">
              Nos engagements
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Des promesses concrètes pour l&apos;avenir de la filière.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map((commitment, index) => (
              <CommitmentCard
                key={index}
                title={commitment.title}
                description={commitment.description}
                icon={commitment.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section Partenaires */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-4xl font-bold text-gray-800">
              Nos partenaires
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Nous collaborons avec plusieurs institutions nationales et
              internationales pour le développement de la filière riz.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner, index) => (
              <PartnerCard
                key={index}
                name={partner.name}
                logo={partner.logo}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section Documents */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-4xl font-bold text-gray-800">
              Documents officiels
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Téléchargez nos documents officiels, statuts et autres
              informations importantes pour mieux nous connaître.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <DocumentCard
              title="Décret OIA-RIZ"
              description="Le décret officiel de création de l'Organisation Interprofessionnelle Agricole de la filière Riz."
              icon={FileText}
              href="/documents/decret-oia-riz.pdf"
              delay={0}
            />
            <DocumentCard
              title="Documentation complète"
              description="L'ensemble de nos documents officiels, statuts et informations importantes."
              icon={Download}
              href="/documents/documentation-site.docx"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Section Contact */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-8 text-4xl font-bold">Prêt à nous rejoindre ?</h2>
            <p className="mx-auto mb-12 max-w-2xl text-xl text-gray-300">
              Contactez-nous pour en savoir plus sur nos activités et comment
              participer au développement de la filière riz en Côte
              d&apos;Ivoire.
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
                  <MessageSquare className="h-5 w-5" />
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
