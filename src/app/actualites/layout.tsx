import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Actualités | OIA RIZ - Nos événements et nouvelles",
  description:
    "Découvrez les dernières actualités d'OIA RIZ, nos événements, assemblées générales et rencontres importantes pour le développement de la filière riz en Côte d'Ivoire.",
  keywords: [
    "OIA RIZ actualités",
    "événements riz",
    "assemblée générale",
    "Yamoussoukro",
    "filière riz",
    "Côte d'Ivoire",
    "nouvelles",
  ],
  openGraph: {
    title: "Actualités | OIA RIZ - Nos événements et nouvelles",
    description: "Découvrez les dernières actualités et événements d'OIA RIZ",
    type: "website",
    images: [
      {
        url: "/images/actualites.jpg",
        width: 1200,
        height: 630,
        alt: "Actualités OIA RIZ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Actualités | OIA RIZ",
    description: "Événements et nouvelles de la filière riz",
  },
};

export default function ActualitesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
