import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Weight } from "lucide-react";
import { ProductFormat } from "@/types/oia";

interface ProductFormatsProps {
  formats: ProductFormat[];
  className?: string;
}

export function ProductFormats({ formats, className }: ProductFormatsProps) {
  if (!formats || formats.length === 0) {
    return null;
  }

  const formatPrice = (price?: number, currency?: string) => {
    if (!price) return "Prix sur demande";

    const formatter = new Intl.NumberFormat("fr-CI", {
      style: "currency",
      currency: currency || "XOF",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });

    return formatter.format(price);
  };

  const formatWeight = (weight: number, unit: string) => {
    if (unit === "kg" && weight < 1) {
      return `${weight * 1000}g`;
    }
    return `${weight}${unit}`;
  };

  const getPackagingIcon = (packaging: string) => {
    switch (packaging) {
      case "sac":
        return <Package className="h-4 w-4" />;
      case "boite":
        return <Package className="h-4 w-4" />;
      case "sachet":
        return <Weight className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getPackagingColor = (packaging: string) => {
    switch (packaging) {
      case "sac":
        return "bg-green-100 text-green-800 border-green-200";
      case "boite":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "sachet":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="text-primary h-5 w-5" />
          Formats disponibles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {formats.map(format => (
            <div
              key={format.id}
              className="rounded-lg border p-4 transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getPackagingIcon(format.packaging)}
                  <span className="font-medium">
                    {formatWeight(format.weight, format.unit)}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className={getPackagingColor(format.packaging)}
                >
                  {format.packaging}
                </Badge>
              </div>

              <div className="text-right">
                <p className="text-primary text-lg font-semibold">
                  {formatPrice(format.price, format.currency)}
                </p>
                {format.price && (
                  <p className="text-muted-foreground text-sm">
                    {formatPrice(
                      Math.round((format.price / format.weight) * 100) / 100,
                      format.currency
                    )}
                    /{format.unit}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3">
          <p className="text-sm text-green-800">
            <strong>💡 Conseil :</strong> Les prix peuvent varier selon la
            région et la quantité commandée. Contactez-nous pour un devis
            personnalisé.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
