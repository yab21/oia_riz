import { Metadata } from "next";
import { ContactForm } from "@/components/features/contact-form";
import { ContactInfo } from "@/components/sections/contact-info";
import { PageLayout } from "@/components/layout/page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GoogleMap } from "@/components/ui/google-map";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contactez-nous | OIA RIZ - Riz 100% Ivoirien",
  description:
    "Contactez OIA RIZ pour toute question sur nos produits, partenariats ou opportunités. Formulaire sécurisé avec upload de documents.",
  keywords: [
    "contact OIA RIZ",
    "riz ivoirien",
    "partenariat",
    "emploi",
    "fournisseur",
    "Côte d'Ivoire",
  ],
  openGraph: {
    title: "Contactez OIA RIZ",
    description: "Votre partenaire pour le riz 100% ivoirien de qualité",
    type: "website",
    images: ["/images/contact/oia-riz-contact.jpg"],
  },
};

export default function ContactPage() {
  return (
    <PageLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-[#253e0c] md:text-5xl">
            Contactez-nous
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-[#648528]">
            Nous sommes là pour répondre à toutes vos questions sur nos
            produits, partenariats et opportunités de collaboration.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Formulaire de contact */}
          <div className="space-y-6">
            <div>
              <h2 className="mb-4 text-2xl font-semibold text-[#253e0c]">
                Envoyez-nous un message
              </h2>
              <p className="text-[#648528]">
                Remplissez le formulaire ci-dessous et nous vous répondrons dans
                les plus brefs délais.
              </p>
            </div>

            <ContactForm />
          </div>

          {/* Informations de contact */}
          <div className="space-y-6">
            <div>
              <h2 className="mb-4 text-2xl font-semibold text-[#253e0c]">
                Nos coordonnées
              </h2>
              <p className="text-[#648528]">
                Retrouvez-nous également par ces moyens de communication.
              </p>
            </div>

            <div className="space-y-4">
              <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-[#a6c96a]/20 p-3">
                      <Mail className="h-6 w-6 text-[#648528]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#253e0c]">Email</h3>
                      <p className="text-[#648528]">contact@oia-riz.ci</p>
                      <p className="text-sm text-[#648528]/70">
                        Réponse sous 24h en moyenne
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-[#648528]/20 p-3">
                      <Phone className="h-6 w-6 text-[#253e0c]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#253e0c]">Téléphone</h3>
                      <p className="text-[#648528]">+225 27 20 30 40 50</p>
                      <p className="text-sm text-[#648528]/70">
                        Lun-Ven : 8h00 - 17h00
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-[#a6c96a]/30 p-3">
                      <MapPin className="h-6 w-6 text-[#253e0c]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#253e0c]">Adresse</h3>
                      <p className="text-[#648528]">
                        Cocody, Riviera Golf
                        <br />
                        Abidjan, Côte d'Ivoire
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-full bg-[#648528]/30 p-3">
                      <Clock className="h-6 w-6 text-[#253e0c]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#253e0c]">
                        Horaires d'ouverture
                      </h3>
                      <div className="text-[#648528]">
                        <p>Lundi - Vendredi : 8h00 - 17h00</p>
                        <p>Samedi : 8h00 - 12h00</p>
                        <p>Dimanche : Fermé</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Carte Google Maps */}
            <Card className="border-0 bg-[#f1f1e5]/95 shadow-md backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#253e0c]">
                  <MapPin className="h-5 w-5 text-[#648528]" />
                  Notre localisation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <GoogleMap className="w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
