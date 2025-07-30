import { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos | OIA RIZ - Qui sommes-nous ?",
  description:
    "Découvrez OIA RIZ, l'Organisation Interprofessionnelle Agricole de la filière Riz en Côte d'Ivoire. Notre mission, nos objectifs, notre fonctionnement et nos engagements pour le développement durable du riz ivoirien.",
  keywords: [
    "OIA RIZ",
    "Organisation Interprofessionnelle Agricole",
    "filière riz",
    "Côte d'Ivoire",
    "riz ivoirien",
    "développement durable",
    "qualité riz",
    "partenaires",
  ],
  openGraph: {
    title: "À propos | OIA RIZ - Qui sommes-nous ?",
    description:
      "Découvrez OIA RIZ et notre engagement pour le développement de la filière riz en Côte d'Ivoire.",
    type: "website",
    images: [
      {
        url: "/images/apropos.jpeg",
        width: 1200,
        height: 630,
        alt: "À propos OIA RIZ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "À propos | OIA RIZ",
    description: "Qui sommes-nous et notre mission pour la filière riz",
  },
};

export default function AProposLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
