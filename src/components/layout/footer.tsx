import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const FOOTER_LINKS = {
  organisation: {
    title: "Organisation",
    links: [
      { href: "/organisation/mission", label: "Notre Mission" },
      { href: "/organisation/organigramme", label: "Organigramme" },
      { href: "/organisation/histoire", label: "Notre Histoire" },
      { href: "/organisation/partenaires", label: "Nos Partenaires" },
    ],
  },
  produits: {
    title: "Nos Produits",
    links: [
      { href: "/produits/riz-blanc", label: "Riz Blanc" },
      { href: "/produits/riz-parfume", label: "Riz Parfumé" },
      { href: "/produits/riz-etuve", label: "Riz Étuvé" },
      { href: "/produits/certifications", label: "Certifications" },
    ],
  },
  services: {
    title: "Services",
    links: [
      { href: "/services/formation", label: "Formation" },
      { href: "/services/conseil", label: "Conseil Agricole" },
      { href: "/services/commercialisation", label: "Commercialisation" },
      { href: "/services/qualite", label: "Contrôle Qualité" },
    ],
  },
  legal: {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions Légales" },
      {
        href: "/politique-confidentialite",
        label: "Politique de Confidentialité",
      },
      { href: "/conditions-utilisation", label: "Conditions d'Utilisation" },
      { href: "/cookies", label: "Politique des Cookies" },
    ],
  },
};

const CONTACT_INFO = [
  { icon: Phone, text: "+225 XX XX XX XX", href: "tel:+225XXXXXXXX" },
  { icon: Mail, text: "contact@oia-riz.ci", href: "mailto:contact@oia-riz.ci" },
  { icon: MapPin, text: "Abidjan, Côte d'Ivoire", href: "#" },
];

const SOCIAL_LINKS = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo and description */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-4 flex items-center space-x-2">
              <Image
                src="/OIA_RIZ_LOGO.jpg"
                alt="OIA RIZ"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <div>
                <div className="text-primary text-xl font-bold">OIA RIZ</div>
                <div className="text-muted-foreground text-sm">
                  Organisation Interprofessionnelle Agricole
                </div>
              </div>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm text-sm">
              Promotion et commercialisation du riz 100% ivoirien de qualité
              supérieure. Ensemble pour une agriculture durable et prospère.
            </p>

            {/* Contact info */}
            <div className="mb-6 space-y-2">
              {CONTACT_INFO.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary flex items-center space-x-2 text-sm transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.text}</span>
                </Link>
              ))}
            </div>

            {/* Social links */}
            <div className="flex space-x-2">
              {SOCIAL_LINKS.map(social => (
                <Button key={social.label} variant="ghost" size="icon" asChild>
                  <Link href={social.href} aria-label={social.label}>
                    <social.icon className="h-4 w-4" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {/* Footer links */}
          {Object.entries(FOOTER_LINKS).map(([key, section]) => (
            <div key={key}>
              <h3 className="mb-4 text-sm font-semibold">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        {/* Bottom section */}
        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <div className="text-muted-foreground text-sm">
            © {currentYear} OIA RIZ. Tous droits réservés.
          </div>
          <div className="text-muted-foreground flex items-center space-x-4 text-sm">
            <span>Riz 100% ivoirien</span>
            <span>•</span>
            <span>Qualité supérieure</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
