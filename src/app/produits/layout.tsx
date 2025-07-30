import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos produits | OIA RIZ - Riz ivoirien de qualité",
  description:
    "Découvrez notre gamme de riz ivoirien : riz local, riz paddy, riz blanc usiné et riz étuvé. Qualité garantie, traçabilité complète et engagement durable pour la filière riz en Côte d'Ivoire.",
  keywords: [
    "riz ivoirien",
    "riz local",
    "riz paddy",
    "riz blanc usiné",
    "riz étuvé",
    "OIA RIZ",
    "qualité riz",
    "Côte d'Ivoire",
    "filière riz",
  ],
  openGraph: {
    title: "Nos produits | OIA RIZ - Riz ivoirien de qualité",
    description: "Découvrez notre gamme complète de riz ivoirien de qualité",
    type: "website",
    images: [
      {
        url: "/images/Photos_des_variétés_de_riz /riz_local2.png",
        width: 1200,
        height: 630,
        alt: "Riz ivoirien OIA RIZ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos produits | OIA RIZ",
    description: "Riz ivoirien de qualité garantie",
  },
};

export default function ProduitsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
