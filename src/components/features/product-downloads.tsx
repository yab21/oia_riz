"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  FileText,
  Image as ImageIcon,
  FileSpreadsheet,
  Award,
  Info,
} from "lucide-react";

interface ProductDownloadsProps {
  productId: string;
  productName: string;
  className?: string;
}

interface DownloadItem {
  id: string;
  title: string;
  description: string;
  type: "pdf" | "image" | "excel" | "certification";
  size: string;
  url: string;
  icon: React.ReactNode;
  color: string;
}

export function ProductDownloads({
  productId,
  productName,
  className,
}: ProductDownloadsProps) {
  // Simulation des documents disponibles
  // En production, ces données viendraient de Sanity ou d'une API
  const downloadItems: DownloadItem[] = [
    {
      id: "fiche-technique",
      title: "Fiche technique",
      description: "Spécifications détaillées du produit",
      type: "pdf",
      size: "2.3 MB",
      url: `/api/downloads/products/${productId}/fiche-technique.pdf`,
      icon: <FileText className="h-4 w-4" />,
      color: "bg-red-100 text-red-800 border-red-200",
    },
    {
      id: "fiche-nutritionnelle",
      title: "Fiche nutritionnelle",
      description: "Valeurs nutritionnelles complètes",
      type: "pdf",
      size: "1.8 MB",
      url: `/api/downloads/products/${productId}/fiche-nutritionnelle.pdf`,
      icon: <FileText className="h-4 w-4" />,
      color: "bg-green-100 text-green-800 border-green-200",
    },
    {
      id: "images-hd",
      title: "Images haute définition",
      description: "Pack d'images produit en haute résolution",
      type: "image",
      size: "15.2 MB",
      url: `/api/downloads/products/${productId}/images-hd.zip`,
      icon: <ImageIcon className="h-4 w-4" />,
      color: "bg-blue-100 text-blue-800 border-blue-200",
    },
    {
      id: "certifications",
      title: "Certificats de qualité",
      description: "Tous les certificats et labels",
      type: "certification",
      size: "4.1 MB",
      url: `/api/downloads/products/${productId}/certifications.pdf`,
      icon: <Award className="h-4 w-4" />,
      color: "bg-purple-100 text-purple-800 border-purple-200",
    },
    {
      id: "analyse-comparative",
      title: "Analyse comparative",
      description: "Tableau comparatif avec autres produits",
      type: "excel",
      size: "890 KB",
      url: `/api/downloads/products/${productId}/analyse-comparative.xlsx`,
      icon: <FileSpreadsheet className="h-4 w-4" />,
      color: "bg-orange-100 text-orange-800 border-orange-200",
    },
  ];

  const handleDownload = async (item: DownloadItem) => {
    try {
      // En production, ceci ferait un appel API pour générer/récupérer le fichier
      // Simulation du téléchargement
      const link = document.createElement("a");
      link.href = item.url;
      link.download = `${productName}-${item.title}.${item.type === "excel" ? "xlsx" : "pdf"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      // Gestion d'erreur silencieuse
      void error;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "pdf":
        return "PDF";
      case "image":
        return "ZIP";
      case "excel":
        return "XLSX";
      case "certification":
        return "PDF";
      default:
        return "DOC";
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="text-primary h-5 w-5" />
          Documents et téléchargements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {downloadItems.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border p-4 transition-shadow hover:shadow-md"
            >
              <div className="flex flex-1 items-start gap-3">
                {/* Icône du type de fichier */}
                <div className={`rounded-lg p-2 ${item.color}`}>
                  {item.icon}
                </div>

                {/* Informations du document */}
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <h4 className="text-sm font-medium">{item.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {getTypeLabel(item.type)}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-1 text-sm">
                    {item.description}
                  </p>

                  <p className="text-muted-foreground text-xs">
                    Taille: {item.size}
                  </p>
                </div>
              </div>

              {/* Bouton de téléchargement */}
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleDownload(item)}
                className="hover:bg-primary hover:text-primary-foreground ml-4"
              >
                <Download className="mr-1 h-4 w-4" />
                Télécharger
              </Button>
            </div>
          ))}
        </div>

        {/* Note informative */}
        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" />
            <div className="text-sm text-blue-800">
              <p className="mb-1 font-medium">Besoin d&apos;aide ?</p>
              <p>
                Si vous rencontrez des difficultés pour télécharger nos
                documents, n&apos;hésitez pas à{" "}
                <a
                  href="/contact"
                  className="font-medium underline hover:no-underline"
                >
                  nous contacter
                </a>
                . Nous pouvons également vous envoyer ces documents par email.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
