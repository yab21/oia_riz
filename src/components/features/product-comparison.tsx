"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/types/oia";

interface ProductComparisonProps {
  products: Product[];
  maxComparisons?: number;
  onDownloadComparison?: (selectedProducts: Product[]) => void;
}

export function ProductComparison({
  products,
  maxComparisons = 3,
  onDownloadComparison,
}: ProductComparisonProps) {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleProductSelect = (product: Product, isSelected: boolean) => {
    if (isSelected) {
      if (selectedProducts.length < maxComparisons) {
        setSelectedProducts(prev => [...prev, product]);
      }
    } else {
      setSelectedProducts(prev => prev.filter(p => p.id !== product.id));
    }
  };

  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleCompare = () => {
    if (selectedProducts.length >= 2) {
      setShowComparison(true);
    }
  };

  const handleDownload = () => {
    onDownloadComparison?.(selectedProducts);
  };

  const isProductSelected = (productId: string) => {
    return selectedProducts.some(p => p.id === productId);
  };

  const canSelectMore = selectedProducts.length < maxComparisons;

  return (
    <div className="space-y-6">
      {/* Product Selection */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-foreground text-xl font-semibold">
            Sélectionner les produits à comparer
          </h3>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-sm">
              {selectedProducts.length}/{maxComparisons} sélectionnés
            </Badge>
            {selectedProducts.length >= 2 && (
              <Button
                onClick={handleCompare}
                className="bg-primary hover:bg-primary/90"
              >
                Comparer
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map(product => {
            const isSelected = isProductSelected(product.id);
            const canSelect = canSelectMore || isSelected;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <Card
                  className={cn(
                    "relative cursor-pointer transition-all duration-300",
                    isSelected
                      ? "ring-primary bg-primary/5 ring-2"
                      : "hover:shadow-md",
                    !canSelect && "cursor-not-allowed opacity-50"
                  )}
                  onClick={() =>
                    canSelect && handleProductSelect(product, !isSelected)
                  }
                >
                  <div className="absolute top-2 right-2 z-10">
                    <Checkbox
                      checked={isSelected}
                      disabled={!canSelect}
                      className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                  </div>

                  <CardHeader className="pb-2">
                    <div className="relative mb-2 h-32">
                      <OptimizedImage
                        src={
                          product.images[0]?.url || "/placeholder-product.jpg"
                        }
                        alt={product.images[0]?.alt || product.name}
                        fill
                        className="rounded-md object-cover"
                      />
                    </div>
                    <CardTitle className="line-clamp-1 text-lg">
                      {product.name}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-muted-foreground mb-2 line-clamp-2 text-sm">
                      {product.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {product.certifications.slice(0, 2).map(cert => (
                        <Badge
                          key={cert.id}
                          variant="secondary"
                          className="text-xs"
                        >
                          {cert.name}
                        </Badge>
                      ))}
                      {product.certifications.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{product.certifications.length - 2}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Selected Products Bar */}
      <AnimatePresence>
        {selectedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed right-4 bottom-4 left-4 z-50"
          >
            <Card className="bg-background/95 border shadow-lg backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="font-medium">Produits sélectionnés:</span>
                    <div className="flex items-center gap-2">
                      {selectedProducts.map(product => (
                        <Badge
                          key={product.id}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          {product.name}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="hover:bg-destructive hover:text-destructive-foreground h-4 w-4 p-0"
                            onClick={() => handleRemoveProduct(product.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {selectedProducts.length >= 2 && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleDownload}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Télécharger
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleCompare}
                          className="bg-primary hover:bg-primary/90"
                        >
                          Comparer
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Table */}
      <AnimatePresence>
        {showComparison && selectedProducts.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{
              duration: 0.4,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">
                    Comparaison des produits
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDownload}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Télécharger PDF
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowComparison(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ComparisonTable products={selectedProducts} />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ComparisonTable({ products }: { products: Product[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="text-muted-foreground p-4 text-left font-medium">
              Caractéristiques
            </th>
            {products.map(product => (
              <th key={product.id} className="min-w-[200px] p-4 text-center">
                <div className="space-y-2">
                  <div className="relative mx-auto h-20 w-20">
                    <OptimizedImage
                      src={product.images[0]?.url || "/placeholder-product.jpg"}
                      alt={product.images[0]?.alt || product.name}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <h4 className="text-sm font-medium">{product.name}</h4>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Description */}
          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Description</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center text-sm">
                {product.description}
              </td>
            ))}
          </tr>

          {/* Catégorie */}
          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Catégorie</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                <Badge variant="outline">{product.category}</Badge>
              </td>
            ))}
          </tr>

          {/* Formats disponibles */}
          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Formats</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                <div className="space-y-1">
                  {product.formats.map(format => (
                    <Badge
                      key={format.id}
                      variant="secondary"
                      className="text-xs"
                    >
                      {format.weight}
                      {format.unit} ({format.packaging})
                    </Badge>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          {/* Certifications */}
          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Certifications</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                <div className="space-y-1">
                  {product.certifications.map(cert => (
                    <Badge
                      key={cert.id}
                      variant="secondary"
                      className="text-xs"
                    >
                      {cert.name}
                    </Badge>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          {/* Informations nutritionnelles */}
          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Calories (pour 100g)</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center font-medium">
                {product.nutritionalInfo.caloriesPer100g} kcal
              </td>
            ))}
          </tr>

          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Protéines</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                {product.nutritionalInfo.protein}g
              </td>
            ))}
          </tr>

          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Glucides</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                {product.nutritionalInfo.carbohydrates}g
              </td>
            ))}
          </tr>

          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Lipides</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                {product.nutritionalInfo.fat}g
              </td>
            ))}
          </tr>

          <tr className="hover:bg-muted/50 border-b">
            <td className="p-4 font-medium">Fibres</td>
            {products.map(product => (
              <td key={product.id} className="p-4 text-center">
                {product.nutritionalInfo.fiber}g
              </td>
            ))}
          </tr>

          {/* Prix (si disponible) */}
          {products.some(p => p.formats.some(f => f.price)) && (
            <tr className="hover:bg-muted/50 border-b">
              <td className="p-4 font-medium">Prix indicatif</td>
              {products.map(product => {
                const priceFormat = product.formats.find(f => f.price);
                return (
                  <td
                    key={product.id}
                    className="text-primary p-4 text-center font-medium"
                  >
                    {priceFormat?.price
                      ? `${priceFormat.price} ${priceFormat.currency || "XOF"}`
                      : "N/A"}
                  </td>
                );
              })}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
