import { Metadata } from "next";
import { Suspense } from "react";
import ResponsiveOrgChart from "@/components/features/responsive-org-chart";
import { FadeIn } from "@/components/ui/fade-in";
import { Users, Target, Award, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Organisation | OIA RIZ - Structure et Gouvernance",
  description:
    "Découvrez la structure organisationnelle d'OIA RIZ, notre équipe dirigeante et notre gouvernance. Organigramme interactif avec les membres du conseil d'administration, bureau exécutif et présidents régionaux.",
  keywords: [
    "OIA RIZ organisation",
    "organigramme",
    "conseil administration",
    "bureau exécutif",
    "gouvernance",
    "structure organisationnelle",
    "présidents régionaux",
    "coordinateurs",
    "équipe dirigeante",
  ],
  openGraph: {
    title: "Organisation | OIA RIZ - Structure et Gouvernance",
    description:
      "Découvrez la structure organisationnelle d'OIA RIZ et notre équipe dirigeante.",
    type: "website",
    images: [
      {
        url: "/images/og/organisation.jpg",
        width: 1200,
        height: 630,
        alt: "Organisation OIA RIZ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Organisation | OIA RIZ",
    description: "Structure organisationnelle et gouvernance d'OIA RIZ",
  },
};

// Composant de chargement pour l'organigramme
function OrgChartSkeleton() {
  return (
    <div className="space-y-6">
      {/* Skeleton pour les statistiques */}
      <div className="rounded-lg bg-[#f1f1e5]/50 p-6 backdrop-blur-sm">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="text-center">
              <div className="mx-auto mb-2 h-8 w-16 animate-pulse rounded bg-[#648528]/30"></div>
              <div className="mx-auto h-4 w-20 animate-pulse rounded bg-[#648528]/30"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Skeleton pour les niveaux hiérarchiques */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="rounded-lg border border-[#648528]/20 bg-[#f1f1e5]/95 p-6 shadow-sm backdrop-blur-sm"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-6 w-8 animate-pulse rounded bg-[#648528]/30"></div>
            <div className="h-6 w-32 animate-pulse rounded bg-[#648528]/30"></div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, j) => (
              <div
                key={j}
                className="rounded-lg border border-[#648528]/20 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 animate-pulse rounded-full bg-[#648528]/30"></div>
                  <div className="flex-1">
                    <div className="mb-2 h-4 w-24 animate-pulse rounded bg-[#648528]/30"></div>
                    <div className="h-3 w-32 animate-pulse rounded bg-[#648528]/30"></div>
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

export default function OrganisationPage() {
  return (
    <div className="min-h-screen bg-[#f1f1e5]">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#648528] via-[#a6c96a] to-[#253e0c] py-16 text-[#f1f1e5]">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#f1f1e5]/20 backdrop-blur-sm">
                <Users className="h-8 w-8" />
              </div>
              <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
                Notre Organisation
              </h1>
              <p className="mx-auto max-w-3xl text-lg text-[#f1f1e5]/90 md:text-xl">
                Découvrez la structure organisationnelle d'OIA RIZ, notre équipe
                dirigeante et notre gouvernance dédiée au développement de la
                filière riz en Côte d'Ivoire.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Valeurs et Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#253e0c]">
                Nos Valeurs Fondamentales
              </h2>
              <p className="mx-auto max-w-2xl text-[#648528]">
                Notre organisation s'appuie sur des valeurs fortes qui guident
                nos actions et notre engagement envers la filière riz.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <FadeIn delay={0.1}>
              <Card className="border-0 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm transition-transform hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#a6c96a]/20">
                    <Target className="h-8 w-8 text-[#648528]" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-[#253e0c]">
                    Excellence
                  </h3>
                  <p className="text-[#648528]">
                    Nous visons l'excellence dans tous nos projets et
                    initiatives pour garantir la qualité du riz ivoirien.
                  </p>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Card className="border-0 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm transition-transform hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#648528]/20">
                    <Award className="h-8 w-8 text-[#253e0c]" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-[#253e0c]">
                    Intégrité
                  </h3>
                  <p className="text-[#648528]">
                    Nous agissons avec transparence et honnêteté dans toutes nos
                    relations avec les producteurs et partenaires.
                  </p>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.3}>
              <Card className="border-0 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm transition-transform hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#a6c96a]/30">
                    <Globe className="h-8 w-8 text-[#253e0c]" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-[#253e0c]">
                    Collaboration
                  </h3>
                  <p className="text-[#648528]">
                    Nous favorisons la collaboration entre tous les acteurs de
                    la filière pour un développement durable.
                  </p>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Organigramme Interactif */}
      <section className="bg-gradient-to-br from-[#a6c96a]/10 to-[#648528]/5 py-16">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#253e0c]">
                Organigramme Interactif
              </h2>
              <p className="mx-auto max-w-2xl text-[#648528]">
                Explorez notre structure organisationnelle et découvrez les
                membres de notre équipe dirigeante. Cliquez sur les niveaux pour
                les développer et sur les membres pour voir leurs détails.
              </p>
            </div>
          </FadeIn>

          <Suspense fallback={<OrgChartSkeleton />}>
            <ResponsiveOrgChart />
          </Suspense>
        </div>
      </section>

      {/* Gouvernance */}
      <section className="bg-[#f1f1e5]/95 py-16 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-[#253e0c]">
                Gouvernance et Fonctionnement
              </h2>
              <p className="mx-auto max-w-3xl text-[#648528]">
                Notre organisation fonctionne selon des principes de gouvernance
                transparente et démocratique, avec une structure claire qui
                favorise la prise de décision collective et l'efficacité
                opérationnelle.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <FadeIn delay={0.1}>
              <Card className="border border-0 border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm">
                <CardContent className="p-8">
                  <h3 className="mb-4 text-xl font-semibold text-[#253e0c]">
                    Conseil d'Administration
                  </h3>
                  <p className="mb-4 text-[#648528]">
                    Le Conseil d'Administration définit les orientations
                    stratégiques et supervise la mise en œuvre des politiques de
                    l'organisation.
                  </p>
                  <ul className="space-y-2 text-sm text-[#648528]">
                    <li>• Définition de la stratégie générale</li>
                    <li>• Supervision des activités</li>
                    <li>• Validation des budgets</li>
                    <li>• Évaluation des performances</li>
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Card className="border border-0 border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm">
                <CardContent className="p-8">
                  <h3 className="mb-4 text-xl font-semibold text-[#253e0c]">
                    Bureau Exécutif
                  </h3>
                  <p className="mb-4 text-[#648528]">
                    Le Bureau Exécutif assure la gestion opérationnelle
                    quotidienne et la mise en œuvre des décisions du Conseil
                    d'Administration.
                  </p>
                  <ul className="space-y-2 text-sm text-[#648528]">
                    <li>• Gestion opérationnelle</li>
                    <li>• Coordination des activités</li>
                    <li>• Relations avec les partenaires</li>
                    <li>• Suivi des projets</li>
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.3}>
              <Card className="border border-0 border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm">
                <CardContent className="p-8">
                  <h3 className="mb-4 text-xl font-semibold text-[#253e0c]">
                    Présidents Régionaux
                  </h3>
                  <p className="mb-4 text-[#648528]">
                    Les Présidents Régionaux représentent l'organisation dans
                    leurs régions respectives et coordonnent les activités
                    locales.
                  </p>
                  <ul className="space-y-2 text-sm text-[#648528]">
                    <li>• Représentation régionale</li>
                    <li>• Coordination locale</li>
                    <li>• Liaison avec les producteurs</li>
                    <li>• Remontée d'informations</li>
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.4}>
              <Card className="border border-0 border-[#648528]/20 bg-[#f1f1e5]/95 shadow-lg backdrop-blur-sm">
                <CardContent className="p-8">
                  <h3 className="mb-4 text-xl font-semibold text-[#253e0c]">
                    Coordinateurs
                  </h3>
                  <p className="mb-4 text-[#648528]">
                    Les Coordinateurs assurent la mise en œuvre des programmes
                    sur le terrain et le suivi des activités locales.
                  </p>
                  <ul className="space-y-2 text-sm text-[#648528]">
                    <li>• Animation locale</li>
                    <li>• Suivi des programmes</li>
                    <li>• Formation des producteurs</li>
                    <li>• Collecte de données</li>
                  </ul>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
