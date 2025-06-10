"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const NAVIGATION_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/organisation", label: "Organisation" },
  { href: "/produits", label: "Nos Produits" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
];

const CONTACT_INFO = [
  { icon: Phone, text: "+225 XX XX XX XX", href: "tel:+225XXXXXXXX" },
  { icon: Mail, text: "contact@oia-riz.ci", href: "mailto:contact@oia-riz.ci" },
  { icon: MapPin, text: "Abidjan, Côte d'Ivoire", href: "#" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      {/* Top bar with contact info */}
      <div className="text-primary-foreground hidden bg-orange-200 lg:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2 text-sm">
            <div className="flex items-center space-x-6">
              {CONTACT_INFO.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="hover:text-primary-foreground/80 flex items-center space-x-2 transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.text}</span>
                </Link>
              ))}
            </div>
            <div className="text-sm">
              Riz 100% ivoirien de qualité supérieure
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/OIA_RIZ_LOGO.jpg"
              alt="OIA RIZ"
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <div className="hidden sm:block">
              <div className="text-primary text-xl font-bold">OIA RIZ</div>
              <div className="text-muted-foreground text-xs">
                Organisation Interprofessionnelle Agricole
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-8 md:flex">
            {NAVIGATION_ITEMS.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-primary text-sm font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="mt-8 flex flex-col space-y-4">
                <div className="flex items-center space-x-2 border-b pb-4">
                  <Image
                    src="/logo-oia-riz.svg"
                    alt="OIA RIZ"
                    width={32}
                    height={32}
                    className="h-8 w-8"
                  />
                  <div>
                    <div className="text-primary font-bold">OIA RIZ</div>
                    <div className="text-muted-foreground text-xs">
                      Organisation Interprofessionnelle
                    </div>
                  </div>
                </div>

                {NAVIGATION_ITEMS.map(item => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-primary py-2 text-lg font-medium transition-colors"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}

                <div className="space-y-3 border-t pt-4">
                  {CONTACT_INFO.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href}
                      className="hover:text-primary flex items-center space-x-3 text-sm transition-colors"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.text}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
