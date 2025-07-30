import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | OIA RIZ - Contactez-nous",
  description:
    "Contactez l'équipe OIA-RIZ pour toute demande d'information, collaboration ou adhésion. Nous sommes à votre disposition pour développer la filière riz en Côte d'Ivoire.",
  keywords: [
    "contact OIA RIZ",
    "adhésion",
    "collaboration",
    "filière riz",
    "Côte d'Ivoire",
    "producteurs",
    "transformateurs",
    "distributeurs",
  ],
  openGraph: {
    title: "Contact | OIA RIZ - Contactez-nous",
    description: "Contactez l'équipe OIA-RIZ pour toute demande",
    type: "website",
    images: [
      {
        url: "/OIA_RIZ_LOGO.jpg",
        width: 1200,
        height: 630,
        alt: "Contact OIA RIZ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | OIA RIZ",
    description: "Contactez-nous pour toute demande",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
