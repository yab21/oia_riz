"use client";

import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
  pdf,
} from "@react-pdf/renderer";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { toast } from "sonner";

// Types pour les produits (réutilisés du composant de comparaison)
interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  images: string[];
  formats: ProductFormat[];
  certifications: string[];
  nutritionalInfo: NutritionalInfo;
  price?: number;
  currency?: string;
}

interface ProductFormat {
  id: string;
  weight: number;
  unit: "kg" | "g";
  packaging: "sac" | "boite" | "sachet";
  price?: number;
}

interface NutritionalInfo {
  caloriesPer100g: number;
  protein: number;
  carbohydrates: number;
  fat: number;
  fiber: number;
  vitamins?: Record<string, number>;
  minerals?: Record<string, number>;
}

// Styles pour le PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 30,
    fontFamily: "Helvetica",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#22C55E",
  },
  logo: {
    width: 80,
    height: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 12,
    color: "#666666",
    marginTop: 5,
  },
  productSection: {
    marginBottom: 25,
    padding: 20,
    backgroundColor: "#f8f9fa",
    borderRadius: 8,
  },
  productHeader: {
    flexDirection: "row",
    marginBottom: 15,
  },
  productImage: {
    width: 120,
    height: 120,
    marginRight: 20,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 5,
  },
  productDescription: {
    fontSize: 12,
    color: "#666666",
    lineHeight: 1.4,
    marginBottom: 10,
  },
  categoryBadge: {
    backgroundColor: "#22C55E",
    color: "#ffffff",
    padding: "4 8",
    borderRadius: 4,
    fontSize: 10,
    alignSelf: "flex-start",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 10,
    marginTop: 15,
  },
  table: {
    display: "flex",
    flexDirection: "column",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    width: "50%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: "#e5e7eb",
    backgroundColor: "#f3f4f6",
    padding: 8,
  },
  tableCol: {
    width: "50%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: "#e5e7eb",
    padding: 8,
  },
  tableCellHeader: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#374151",
  },
  tableCell: {
    fontSize: 11,
    color: "#6b7280",
  },
  certificationsList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  certificationBadge: {
    backgroundColor: "#EAB308",
    color: "#ffffff",
    padding: "3 6",
    borderRadius: 3,
    fontSize: 9,
  },
  formatsList: {
    flexDirection: "column",
    gap: 3,
  },
  formatItem: {
    fontSize: 10,
    color: "#6b7280",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 30,
    right: 30,
    textAlign: "center",
    color: "#9ca3af",
    fontSize: 10,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingTop: 10,
  },
  comparisonTable: {
    display: "flex",
    flexDirection: "column",
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginTop: 20,
  },
  comparisonRow: {
    margin: "auto",
    flexDirection: "row",
  },
  comparisonColHeader: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: "#e5e7eb",
    backgroundColor: "#f3f4f6",
    padding: 6,
  },
  comparisonCol: {
    width: "25%",
    borderStyle: "solid",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: "#e5e7eb",
    padding: 6,
  },
});

// Composant PDF pour un seul produit
const ProductPDF = ({ product }: { product: Product }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>OIA RIZ</Text>
          <Text style={styles.subtitle}>Fiche Produit</Text>
        </View>
        <Text style={styles.subtitle}>
          {new Date().toLocaleDateString("fr-FR")}
        </Text>
      </View>

      {/* Product Section */}
      <View style={styles.productSection}>
        <View style={styles.productHeader}>
          {product.images[0] && (
            <Image style={styles.productImage} src={product.images[0]} />
          )}
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productDescription}>{product.description}</Text>
            <View style={styles.categoryBadge}>
              <Text>{product.category}</Text>
            </View>
          </View>
        </View>

        {/* Formats disponibles */}
        <Text style={styles.sectionTitle}>Formats disponibles</Text>
        <View style={styles.formatsList}>
          {product.formats.map(format => (
            <Text key={format.id} style={styles.formatItem}>
              • {format.weight}
              {format.unit} - {format.packaging}
              {format.price &&
                ` - ${format.price} ${product.currency || "XOF"}`}
            </Text>
          ))}
        </View>

        {/* Certifications */}
        <Text style={styles.sectionTitle}>Certifications</Text>
        <View style={styles.certificationsList}>
          {product.certifications.map((cert, index) => (
            <View key={index} style={styles.certificationBadge}>
              <Text>{cert}</Text>
            </View>
          ))}
        </View>

        {/* Informations nutritionnelles */}
        <Text style={styles.sectionTitle}>
          Informations nutritionnelles (pour 100g)
        </Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <View style={styles.tableColHeader}>
              <Text style={styles.tableCellHeader}>Nutriment</Text>
            </View>
            <View style={styles.tableColHeader}>
              <Text style={styles.tableCellHeader}>Valeur</Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>Calories</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.caloriesPer100g} kcal
              </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>Protéines</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.protein}g
              </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>Glucides</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.carbohydrates}g
              </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>Lipides</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.fat}g
              </Text>
            </View>
          </View>
          <View style={styles.tableRow}>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>Fibres</Text>
            </View>
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.fiber}g
              </Text>
            </View>
          </View>
        </View>

        {/* Prix */}
        {product.price && (
          <>
            <Text style={styles.sectionTitle}>Prix indicatif</Text>
            <Text style={styles.tableCell}>
              {product.price} {product.currency || "XOF"}
            </Text>
          </>
        )}
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        OIA RIZ - Organisation Interprofessionnelle Agricole du Riz de Côte
        d'Ivoire
        {"\n"}www.oia-riz.ci
      </Text>
    </Page>
  </Document>
);

// Composant PDF pour la comparaison de produits
const ComparisonPDF = ({ products }: { products: Product[] }) => (
  <Document>
    <Page size="A4" style={styles.page} orientation="landscape">
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>OIA RIZ</Text>
          <Text style={styles.subtitle}>Comparaison de Produits</Text>
        </View>
        <Text style={styles.subtitle}>
          {new Date().toLocaleDateString("fr-FR")}
        </Text>
      </View>

      {/* Comparison Table */}
      <View style={styles.comparisonTable}>
        {/* Header Row */}
        <View style={styles.comparisonRow}>
          <View style={styles.comparisonColHeader}>
            <Text style={styles.tableCellHeader}>Caractéristiques</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonColHeader}>
              <Text style={styles.tableCellHeader}>{product.name}</Text>
            </View>
          ))}
        </View>

        {/* Description Row */}
        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Description</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>{product.description}</Text>
            </View>
          ))}
        </View>

        {/* Category Row */}
        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Catégorie</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>{product.category}</Text>
            </View>
          ))}
        </View>

        {/* Nutritional Info Rows */}
        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Calories (100g)</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.caloriesPer100g} kcal
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Protéines</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.protein}g
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Glucides</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.carbohydrates}g
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Lipides</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.fat}g
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.comparisonRow}>
          <View style={styles.comparisonCol}>
            <Text style={styles.tableCellHeader}>Fibres</Text>
          </View>
          {products.map(product => (
            <View key={product.id} style={styles.comparisonCol}>
              <Text style={styles.tableCell}>
                {product.nutritionalInfo.fiber}g
              </Text>
            </View>
          ))}
        </View>

        {/* Price Row (if available) */}
        {products.some(p => p.price) && (
          <View style={styles.comparisonRow}>
            <View style={styles.comparisonCol}>
              <Text style={styles.tableCellHeader}>Prix indicatif</Text>
            </View>
            {products.map(product => (
              <View key={product.id} style={styles.comparisonCol}>
                <Text style={styles.tableCell}>
                  {product.price
                    ? `${product.price} ${product.currency || "XOF"}`
                    : "N/A"}
                </Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        OIA RIZ - Organisation Interprofessionnelle Agricole du Riz de Côte
        d'Ivoire - www.oia-riz.ci
      </Text>
    </Page>
  </Document>
);

// Props pour le composant principal
interface ProductPDFGeneratorProps {
  product?: Product;
  products?: Product[];
  type: "single" | "comparison";
  buttonText?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

export function ProductPDFGenerator({
  product,
  products,
  type,
  buttonText,
  variant = "default",
  size = "default",
}: ProductPDFGeneratorProps) {
  const handleDownload = async () => {
    try {
      let doc;
      let filename;

      if (type === "single" && product) {
        doc = <ProductPDF product={product} />;
        filename = `fiche-produit-${product.name.toLowerCase().replace(/\s+/g, "-")}.pdf`;
      } else if (type === "comparison" && products && products.length > 0) {
        doc = <ComparisonPDF products={products} />;
        filename = `comparaison-produits-${Date.now()}.pdf`;
      } else {
        toast.error("Données manquantes pour générer le PDF");
        return;
      }

      // Générer le PDF
      const blob = await pdf(doc).toBlob();

      // Créer un lien de téléchargement
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("PDF téléchargé avec succès !");
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      toast.error("Erreur lors de la génération du PDF");
    }
  };

  const getButtonText = () => {
    if (buttonText) return buttonText;
    return type === "single"
      ? "Télécharger la fiche"
      : "Télécharger la comparaison";
  };

  return (
    <Button
      onClick={handleDownload}
      variant={variant}
      size={size}
      className="flex items-center gap-2"
    >
      {type === "single" ? (
        <FileText className="h-4 w-4" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      {getButtonText()}
    </Button>
  );
}
