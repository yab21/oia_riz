import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar, Building } from "lucide-react";
import { Certification } from "@/types/oia";
import Image from "next/image";

interface ProductCertificationsProps {
  certifications: Certification[];
  className?: string;
}

export function ProductCertifications({
  certifications,
  className,
}: ProductCertificationsProps) {
  if (!certifications || certifications.length === 0) {
    return null;
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("fr-CI", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  const isExpiringSoon = (validUntil?: Date) => {
    if (!validUntil) return false;
    const now = new Date();
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setMonth(now.getMonth() + 3);
    return validUntil <= threeMonthsFromNow;
  };

  const isExpired = (validUntil?: Date) => {
    if (!validUntil) return false;
    return validUntil < new Date();
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="text-primary h-5 w-5" />
          Certifications et labels
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {certifications.map(certification => (
            <div
              key={certification.id}
              className="rounded-lg border p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                {/* Logo de certification */}
                {certification.logo ? (
                  <div className="flex-shrink-0">
                    <Image
                      src={certification.logo}
                      alt={`Logo ${certification.name}`}
                      width={48}
                      height={48}
                      className="rounded-lg object-contain"
                    />
                  </div>
                ) : (
                  <div className="bg-primary/10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg">
                    <Award className="text-primary h-6 w-6" />
                  </div>
                )}

                {/* Informations de certification */}
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-start justify-between">
                    <h4 className="text-sm leading-tight font-semibold">
                      {certification.name}
                    </h4>

                    {/* Badge de statut */}
                    {certification.validUntil && (
                      <Badge
                        variant={
                          isExpired(certification.validUntil)
                            ? "destructive"
                            : isExpiringSoon(certification.validUntil)
                              ? "secondary"
                              : "default"
                        }
                        className="ml-2 text-xs"
                      >
                        {isExpired(certification.validUntil)
                          ? "Expiré"
                          : isExpiringSoon(certification.validUntil)
                            ? "Expire bientôt"
                            : "Valide"}
                      </Badge>
                    )}
                  </div>

                  {/* Description */}
                  {certification.description && (
                    <p className="text-muted-foreground mb-3 line-clamp-2 text-sm">
                      {certification.description}
                    </p>
                  )}

                  {/* Informations supplémentaires */}
                  <div className="space-y-1">
                    <div className="text-muted-foreground flex items-center gap-2 text-xs">
                      <Building className="h-3 w-3" />
                      <span>Délivré par {certification.issuer}</span>
                    </div>

                    {certification.validUntil && (
                      <div className="text-muted-foreground flex items-center gap-2 text-xs">
                        <Calendar className="h-3 w-3" />
                        <span>
                          Valide jusqu&apos;au{" "}
                          {formatDate(certification.validUntil)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message informatif */}
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3">
          <p className="text-sm text-blue-800">
            <strong>🏆 Qualité garantie :</strong> Nos certifications attestent
            de notre engagement pour la qualité, la traçabilité et le respect
            des normes internationales.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
