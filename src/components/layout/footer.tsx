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
  ArrowRight,
  Leaf,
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
    <footer className="from-primary/5 via-background to-secondary/5 border-primary/10 relative overflow-hidden border-t bg-gradient-to-br">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="bg-primary absolute top-0 left-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"></div>
        <div className="bg-secondary absolute right-0 bottom-0 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full blur-3xl"></div>
        <div className="bg-accent absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"></div>
      </div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative container mx-auto px-4 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Brand section - Enhanced */}
          <div className="lg:col-span-5">
            <div className="space-y-6">
              {/* Logo and brand */}
              <Link
                href="/"
                className="group inline-flex items-center space-x-3 transition-transform hover:scale-105"
              >
                <div className="relative">
                  <div className="bg-primary/20 absolute inset-0 rounded-full blur-md"></div>
                  <Image
                    src="/OIA_RIZ_LOGO.jpg"
                    alt="OIA RIZ"
                    width={56}
                    height={56}
                    className="border-primary/20 relative h-14 w-14 rounded-full border-2 shadow-lg"
                  />
                </div>
                <div>
                  <div className="text-primary text-2xl font-bold tracking-tight">
                    OIA RIZ
                  </div>
                  <div className="text-muted-foreground text-sm font-medium">
                    Organisation Interprofessionnelle Agricole
                  </div>
                </div>
              </Link>

              {/* Mission statement */}
              <div className="space-y-3">
                <p className="text-foreground/80 max-w-md text-base leading-relaxed">
                  Promotion et commercialisation du riz 100% ivoirien de qualité
                  supérieure.
                  <span className="text-primary font-medium">
                    {" "}
                    Ensemble pour une agriculture durable et prospère.
                  </span>
                </p>

                {/* Quality badges */}
                <div className="flex flex-wrap gap-2">
                  <div className="bg-primary/10 text-primary inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium">
                    <Leaf className="h-3 w-3" />
                    100% Ivoirien
                  </div>
                  <div className="bg-accent/10 text-accent-foreground inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium">
                    ⭐ Qualité Premium
                  </div>
                </div>
              </div>

              {/* Contact info - Enhanced */}
              <div className="space-y-3">
                <h4 className="text-foreground text-sm font-semibold tracking-wider uppercase">
                  Contact
                </h4>
                <div className="space-y-2">
                  {CONTACT_INFO.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      className="group text-muted-foreground hover:text-primary flex items-center space-x-3 transition-all duration-200 hover:translate-x-1"
                    >
                      <div className="bg-primary/10 group-hover:bg-primary/20 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg transition-colors">
                        <item.icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm">{item.text}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Social links - Enhanced */}
              <div className="space-y-3">
                <h4 className="text-foreground text-sm font-semibold tracking-wider uppercase">
                  Suivez-nous
                </h4>
                <div className="flex space-x-2">
                  {SOCIAL_LINKS.map(social => (
                    <Button
                      key={social.label}
                      variant="ghost"
                      size="icon"
                      asChild
                      className="bg-primary/5 hover:bg-primary hover:text-primary-foreground h-10 w-10 transition-all duration-200 hover:scale-110 hover:shadow-lg"
                    >
                      <Link href={social.href} aria-label={social.label}>
                        <social.icon className="h-4 w-4" />
                      </Link>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation links - Enhanced */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {Object.entries(FOOTER_LINKS).map(([key, section]) => (
                <div key={key} className="space-y-4">
                  <h3 className="text-foreground border-primary/20 border-b pb-2 text-sm font-semibold tracking-wider uppercase">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map(link => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group text-muted-foreground hover:text-primary flex items-center text-sm transition-all duration-200 hover:translate-x-1"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="ml-1 h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter section */}
        <div className="from-primary/10 via-accent/5 to-secondary/10 border-primary/20 mt-16 rounded-2xl border bg-gradient-to-r p-8">
          <div className="space-y-4 text-center">
            <h3 className="text-foreground text-xl font-bold">
              Restez informé
            </h3>
            <p className="text-muted-foreground mx-auto max-w-md text-sm">
              Recevez les dernières actualités sur nos produits et l'agriculture
              ivoirienne
            </p>
            <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="bg-background border-primary/20 focus:ring-primary/50 flex-1 rounded-lg border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg px-6 py-2 font-medium transition-all duration-200 hover:shadow-lg">
                S'abonner
              </Button>
            </div>
          </div>
        </div>

        <Separator className="bg-primary/20 my-12" />

        {/* Bottom section - Enhanced */}
        <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
          <div className="text-muted-foreground text-center text-sm md:text-left">
            © {currentYear} OIA RIZ. Tous droits réservés. | Développé avec ❤️
            en Côte d'Ivoire
          </div>
          <div className="flex items-center space-x-6 text-sm">
            <div className="text-primary flex items-center space-x-2 font-medium">
              <div className="bg-primary h-2 w-2 animate-pulse rounded-full"></div>
              <span>Riz 100% ivoirien</span>
            </div>
            <div className="text-muted-foreground">•</div>
            <div className="text-accent flex items-center space-x-2 font-medium">
              <div className="bg-accent h-2 w-2 animate-pulse rounded-full"></div>
              <span>Qualité supérieure</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
