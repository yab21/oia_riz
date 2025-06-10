import NewsSection from "@/components/sections/news-section";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { FadeIn } from "@/components/ui/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, Users, Target, Handshake, Award } from "lucide-react";
import Image from "next/image";
import InteractiveOrgChart from "@/components/features/interactive-org-chart";

export default function Home() {
  return (
    <main className="min-h-screen font-sans">
      {/* Hero Section avec Carousel - Alternance beige/vert */}
      <HeroCarousel />

      {/* Section Organigramme - Background beige avec fonts verts */}
      <section className="bg-[#f1f1e5] py-20">
        <div className="container mx-auto px-4">
          <FadeIn className="mb-16 text-center">
            <h2 className="font-heading mb-6 text-3xl font-bold text-[#253e0c] md:text-4xl">
              Organigramme
            </h2>
            <p className="font-body mx-auto max-w-3xl text-lg leading-relaxed text-[#648528]">
              Chez OIA Riz, notre force réside dans une organisation structurée,
              démocratique et ancrée dans les réalités régionales de la Côte
              d'Ivoire. Notre organigramme reflète une volonté de gouvernance
              participative, de proximité avec les producteurs, et d'efficacité
              dans la prise de décision.{" "}
              <Link
                href="/organisation"
                className="font-semibold text-[#253e0c] underline decoration-2 underline-offset-4 transition-colors hover:text-[#648528]"
              >
                voir plus
              </Link>
            </p>
          </FadeIn>

          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl border border-[#648528]/20 bg-gradient-to-br from-[#a6c96a]/20 to-[#648528]/10 p-8 shadow-2xl backdrop-blur-sm">
              <InteractiveOrgChart />
            </div>
          </div>
        </div>
      </section>

      {/* Section Les actions - Background vert clair avec fonts beige clair */}
      <section className="bg-gradient-to-br from-[#a6c96a] via-[#648528] to-[#253e0c] py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Texte à gauche */}
            <div>
              <FadeIn direction="left">
                <h2 className="font-heading mb-6 text-3xl font-bold text-[#f1f1e5] md:text-4xl">
                  Les actions
                </h2>
                <p className="font-body mb-6 text-lg leading-relaxed text-[#f1f1e5]/90">
                  Chaque saison, OIA Riz accompagne ses centaines de producteurs
                  dans la structuration, la formation et la valorisation de leur
                  travail. De la semence à la commercialisation, nous soutenons
                  une agriculture durable et inclusive, porteuse de progrès
                  social. Nos actions concrètes sur le terrain renforcent la
                  souveraineté alimentaire ivoirienne et créent de la valeur
                  pour les communautés rurales.{" "}
                  <Link
                    href="/actualites"
                    className="font-semibold text-[#f1f1e5] underline decoration-2 underline-offset-4 transition-colors hover:text-[#f1f1e5]/80"
                  >
                    voir plus
                  </Link>
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-lg border border-[#f1f1e5]/20 bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <Target className="h-6 w-6 text-[#f1f1e5]" />
                    <span className="font-body font-medium text-[#f1f1e5]">
                      Formation des producteurs
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-[#f1f1e5]/20 bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <Users className="h-6 w-6 text-[#f1f1e5]" />
                    <span className="font-body font-medium text-[#f1f1e5]">
                      Structuration coopérative
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-[#f1f1e5]/20 bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <Handshake className="h-6 w-6 text-[#f1f1e5]" />
                    <span className="font-body font-medium text-[#f1f1e5]">
                      Appui à la commercialisation
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-[#f1f1e5]/20 bg-[#f1f1e5]/10 p-4 backdrop-blur-sm">
                    <Award className="h-6 w-6 text-[#f1f1e5]" />
                    <span className="font-body font-medium text-[#f1f1e5]">
                      Certification qualité
                    </span>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Photos des actions à droite */}
            <div>
              <FadeIn direction="right">
                <div className="relative">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="relative h-40 overflow-hidden rounded-lg shadow-2xl ring-2 ring-[#f1f1e5]/30">
                        <Image
                          src="/images/actions2-section.jpg"
                          alt="Formation des producteurs"
                          fill
                          className="object-cover"
                          placeholder="blur"
                          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        />
                      </div>
                      <div className="relative h-32 overflow-hidden rounded-lg shadow-2xl ring-2 ring-[#f1f1e5]/30">
                        <Image
                          src="/images/actions1-section.jpg"
                          alt="Commercialisation du riz"
                          fill
                          className="object-cover"
                          placeholder="blur"
                          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="relative h-32 overflow-hidden rounded-lg shadow-2xl ring-2 ring-[#f1f1e5]/30">
                        <Image
                          src="/images/actions3-section.jpg"
                          alt="Rencontres avec les producteurs"
                          fill
                          className="object-cover"
                          placeholder="blur"
                          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        />
                      </div>
                      <div className="relative h-40 overflow-hidden rounded-lg shadow-2xl ring-2 ring-[#f1f1e5]/30">
                        <Image
                          src="/images/actions4-section.jpg"
                          alt="Actions sur le terrain"
                          fill
                          className="object-cover"
                          placeholder="blur"
                          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                        />
                      </div>
                    </div>
                  </div>
                  <div className="font-body absolute -bottom-2 -left-2 rounded-lg bg-gradient-to-r from-[#f1f1e5] to-[#f1f1e5]/90 px-4 py-2 text-sm font-semibold text-[#253e0c] shadow-2xl">
                    Photos des actions et des rencontres avec les producteurs
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Section Ils nous font confiance ! - Background beige avec fonts verts */}
      <section className="bg-[#f1f1e5] py-20">
        <div className="container mx-auto px-4">
          <FadeIn className="mb-16 text-center">
            <h2 className="font-heading mb-6 text-3xl font-bold text-[#253e0c] md:text-4xl">
              Ils nous font confiance !
            </h2>
            <p className="font-body mx-auto max-w-2xl text-lg text-[#648528]">
              Nos partenaires nous accompagnent dans notre mission de
              développement de la filière rizicole ivoirienne
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map(index => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="hover:shadow-3xl flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-[#a6c96a]/20 to-[#648528]/10 p-4 shadow-2xl ring-2 ring-[#648528]/20 backdrop-blur-sm transition-all duration-300 hover:scale-105">
                  <div className="relative h-16 w-16">
                    <Image
                      src="/logo_adc.png"
                      alt={`Partenaire ${index}`}
                      fill
                      className="object-contain"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                    />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn className="mt-12 text-center">
            <p className="font-body text-sm text-[#648528] italic">
              "OIA Riz, des producteurs engagés pour nourrir la nation."
            </p>
          </FadeIn>
        </div>
      </section>

      {/* News Section - Background vert clair avec fonts beige clair */}
      <div className="bg-gradient-to-br from-[#a6c96a] via-[#648528] to-[#253e0c]">
        <NewsSection />
      </div>

      {/* CTA Section - Background beige avec fonts verts */}
      <section className="bg-[#f1f1e5] py-20">
        <div className="container mx-auto px-4">
          <FadeIn className="text-center">
            <h2 className="mb-6 text-3xl font-bold text-[#253e0c] md:text-4xl">
              Découvrez Notre Gamme de Produits
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-[#648528]">
              Du riz blanc traditionnel aux variétés parfumées, trouvez le
              produit qui correspond à vos besoins.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="rounded-lg bg-gradient-to-r from-[#648528] to-[#a6c96a] px-8 py-3 font-medium text-[#f1f1e5] transition-all duration-300 hover:from-[#253e0c] hover:to-[#648528]"
              >
                <Link href="/produits">Voir nos produits</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-lg border-[#648528] px-8 py-3 font-medium text-[#648528] transition-all duration-300 hover:bg-[#648528] hover:text-[#f1f1e5]"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
