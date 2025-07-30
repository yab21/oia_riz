import { FadeIn } from "@/components/ui/fade-in";

export default function ContactLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fdf4] via-white to-[#f1f1e5]">
      {/* Hero Section Loading */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#648528] via-[#a6c96a] to-[#253e0c] py-20 text-white">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative container mx-auto px-4">
          <FadeIn>
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <div className="h-8 w-8 animate-pulse rounded-full bg-white/30" />
              </div>
              <div className="mb-6 h-16 animate-pulse rounded-lg bg-white/20" />
              <div className="mb-4 h-6 animate-pulse rounded-lg bg-white/20" />
              <div className="mx-auto h-6 w-3/4 animate-pulse rounded-lg bg-white/20" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main Content Loading */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            {/* Introduction Loading */}
            <FadeIn>
              <div className="mb-16 text-center">
                <div className="mb-4 h-6 animate-pulse rounded-lg bg-[#648528]/20" />
                <div className="mx-auto h-6 w-2/3 animate-pulse rounded-lg bg-[#648528]/20" />
              </div>
            </FadeIn>

            {/* Contact Content Loading */}
            <FadeIn>
              <div className="mb-16">
                {/* Header Loading */}
                <div className="mb-8">
                  <div className="mb-4 inline-block rounded-lg bg-[#648528] px-6 py-2 text-white">
                    <div className="h-4 w-16 animate-pulse rounded bg-white/30" />
                  </div>
                  <div className="mb-4 h-12 animate-pulse rounded-lg bg-[#253e0c]/20" />
                </div>

                {/* Layout 2 colonnes Loading */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                  {/* Informations de contact Loading */}
                  <div className="space-y-8">
                    {/* Message d'introduction Loading */}
                    <div className="space-y-4">
                      <div className="h-4 animate-pulse rounded bg-[#648528]/20" />
                      <div className="h-4 w-5/6 animate-pulse rounded bg-[#648528]/20" />
                    </div>

                    {/* Adresse Loading */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-6 w-6 animate-pulse rounded-full bg-[#648528]/20" />
                        <div className="h-6 w-24 animate-pulse rounded bg-[#253e0c]/20" />
                      </div>
                      <div className="rounded-xl border border-[#648528]/10 bg-white/60 p-4 backdrop-blur-sm">
                        <div className="space-y-2">
                          <div className="h-4 animate-pulse rounded bg-[#648528]/20" />
                          <div className="h-4 w-4/5 animate-pulse rounded bg-[#648528]/20" />
                          <div className="h-4 w-3/5 animate-pulse rounded bg-[#648528]/20" />
                        </div>
                      </div>
                    </div>

                    {/* Email Loading */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-6 w-6 animate-pulse rounded-full bg-[#648528]/20" />
                        <div className="h-6 w-32 animate-pulse rounded bg-[#253e0c]/20" />
                      </div>
                      <div className="rounded-xl border border-[#648528]/10 bg-white/60 p-4 backdrop-blur-sm">
                        <div className="h-4 animate-pulse rounded bg-[#648528]/20" />
                      </div>
                    </div>

                    {/* Téléphone Loading */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-6 w-6 animate-pulse rounded-full bg-[#648528]/20" />
                        <div className="h-6 w-24 animate-pulse rounded bg-[#253e0c]/20" />
                      </div>
                      <div className="rounded-xl border border-[#648528]/10 bg-white/60 p-4 backdrop-blur-sm">
                        <div className="h-4 animate-pulse rounded bg-[#648528]/20" />
                      </div>
                    </div>

                    {/* Types de partenaires Loading */}
                    <div className="space-y-4">
                      <div className="h-6 w-40 animate-pulse rounded bg-[#253e0c]/20" />
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {[1, 2, 3, 4].map(item => (
                          <div
                            key={item}
                            className="flex items-center gap-3 rounded-lg border border-[#648528]/10 bg-white/60 p-3 backdrop-blur-sm"
                          >
                            <div className="h-8 w-8 animate-pulse rounded-full bg-[#648528]/20" />
                            <div className="h-4 w-20 animate-pulse rounded bg-[#648528]/20" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Formulaire de contact Loading */}
                  <div className="space-y-6">
                    <div className="rounded-2xl border border-[#648528]/10 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
                      <div className="mb-6 h-8 animate-pulse rounded-lg bg-[#253e0c]/20" />

                      <div className="space-y-6">
                        {/* Nom et prénoms Loading */}
                        <div className="space-y-2">
                          <div className="h-4 w-32 animate-pulse rounded bg-[#253e0c]/20" />
                          <div className="h-12 animate-pulse rounded-lg bg-[#648528]/10" />
                        </div>

                        {/* Email Loading */}
                        <div className="space-y-2">
                          <div className="h-4 w-16 animate-pulse rounded bg-[#253e0c]/20" />
                          <div className="h-12 animate-pulse rounded-lg bg-[#648528]/10" />
                        </div>

                        {/* Objet Loading */}
                        <div className="space-y-2">
                          <div className="h-4 w-12 animate-pulse rounded bg-[#253e0c]/20" />
                          <div className="h-12 animate-pulse rounded-lg bg-[#648528]/10" />
                        </div>

                        {/* Téléphone Loading */}
                        <div className="space-y-2">
                          <div className="h-4 w-20 animate-pulse rounded bg-[#253e0c]/20" />
                          <div className="h-12 animate-pulse rounded-lg bg-[#648528]/10" />
                        </div>

                        {/* Message Loading */}
                        <div className="space-y-2">
                          <div className="h-4 w-16 animate-pulse rounded bg-[#253e0c]/20" />
                          <div className="h-32 animate-pulse rounded-lg bg-[#648528]/10" />
                        </div>

                        {/* Bouton d'envoi Loading */}
                        <div className="h-14 animate-pulse rounded-lg bg-[#648528]/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Section informations supplémentaires Loading */}
            <FadeIn>
              <div className="mb-16">
                <div className="mb-8 h-10 animate-pulse rounded-lg bg-[#253e0c]/20" />
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {[1, 2, 3].map(item => (
                    <div
                      key={item}
                      className="rounded-xl border border-[#648528]/10 bg-white/60 p-6 backdrop-blur-sm"
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <div className="h-12 w-12 animate-pulse rounded-full bg-[#648528]/20" />
                        <div className="h-6 w-24 animate-pulse rounded bg-[#253e0c]/20" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 animate-pulse rounded bg-[#648528]/20" />
                        <div className="h-4 w-5/6 animate-pulse rounded bg-[#648528]/20" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer Loading */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16">
        <div className="relative container mx-auto px-4">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-3">
            {/* Logo Section Loading */}
            <div className="text-center md:text-left">
              <div className="mb-6">
                <div className="mx-auto h-20 w-20 animate-pulse rounded-2xl bg-white/10 md:mx-0" />
              </div>
              <div className="mb-3 h-6 animate-pulse rounded bg-white/20" />
              <div className="space-y-2">
                <div className="h-4 animate-pulse rounded bg-white/10" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-white/10" />
              </div>
            </div>

            {/* Social Media & Quick Links Loading */}
            <div className="text-center">
              <div className="mb-6 h-6 animate-pulse rounded bg-white/20" />
              <div className="mb-8 flex justify-center gap-4">
                <div className="h-12 w-12 animate-pulse rounded-xl bg-white/10" />
                <div className="h-12 w-12 animate-pulse rounded-xl bg-white/10" />
              </div>
              <div className="space-y-3">
                {[1, 2, 3].map(item => (
                  <div
                    key={item}
                    className="h-4 animate-pulse rounded bg-white/10"
                  />
                ))}
              </div>
            </div>

            {/* Contact Info Loading */}
            <div className="text-center md:text-right">
              <div className="mb-6 h-6 animate-pulse rounded bg-white/20" />
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="mb-3 h-5 animate-pulse rounded bg-white/20" />
                  <div className="space-y-2">
                    <div className="h-4 animate-pulse rounded bg-white/10" />
                    <div className="h-4 w-4/5 animate-pulse rounded bg-white/10" />
                    <div className="h-4 w-3/5 animate-pulse rounded bg-white/10" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-3 rounded-lg bg-white/5 p-3 md:justify-end">
                    <div className="h-5 w-5 animate-pulse rounded-full bg-white/20" />
                    <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
                  </div>
                  <div className="flex items-center justify-center gap-3 rounded-lg bg-white/5 p-3 md:justify-end">
                    <div className="h-5 w-5 animate-pulse rounded-full bg-white/20" />
                    <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom Loading */}
          <div className="mt-16 border-t border-white/10 pt-8 text-center">
            <div className="h-4 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      </footer>
    </div>
  );
}
