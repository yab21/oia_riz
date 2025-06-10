import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Utensils, Zap, Wheat, Droplets } from "lucide-react";
import { NutritionalInfo } from "@/types/oia";

interface ProductNutritionProps {
  nutritionalInfo: NutritionalInfo;
  className?: string;
}

export function ProductNutrition({
  nutritionalInfo,
  className,
}: ProductNutritionProps) {
  if (!nutritionalInfo) {
    return null;
  }

  // Valeurs de référence pour 100g (approximatives pour le riz)
  const referenceValues = {
    calories: 2000, // Apport journalier recommandé
    protein: 50, // Apport journalier recommandé
    carbohydrates: 300, // Apport journalier recommandé
    fat: 70, // Apport journalier recommandé
    fiber: 25, // Apport journalier recommandé
  };

  const calculatePercentage = (value: number, reference: number) => {
    return Math.min((value / reference) * 100, 100);
  };

  const nutritionItems = [
    {
      label: "Calories",
      value: nutritionalInfo.caloriesPer100g,
      unit: "kcal",
      icon: <Zap className="h-4 w-4" />,
      color: "bg-orange-500",
      percentage: calculatePercentage(
        nutritionalInfo.caloriesPer100g,
        referenceValues.calories
      ),
    },
    {
      label: "Protéines",
      value: nutritionalInfo.protein,
      unit: "g",
      icon: <Wheat className="h-4 w-4" />,
      color: "bg-green-500",
      percentage: calculatePercentage(
        nutritionalInfo.protein,
        referenceValues.protein
      ),
    },
    {
      label: "Glucides",
      value: nutritionalInfo.carbohydrates,
      unit: "g",
      icon: <Utensils className="h-4 w-4" />,
      color: "bg-blue-500",
      percentage: calculatePercentage(
        nutritionalInfo.carbohydrates,
        referenceValues.carbohydrates
      ),
    },
    {
      label: "Lipides",
      value: nutritionalInfo.fat,
      unit: "g",
      icon: <Droplets className="h-4 w-4" />,
      color: "bg-yellow-500",
      percentage: calculatePercentage(nutritionalInfo.fat, referenceValues.fat),
    },
    {
      label: "Fibres",
      value: nutritionalInfo.fiber,
      unit: "g",
      icon: <Wheat className="h-4 w-4" />,
      color: "bg-purple-500",
      percentage: calculatePercentage(
        nutritionalInfo.fiber,
        referenceValues.fiber
      ),
    },
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Utensils className="text-primary h-5 w-5" />
          Informations nutritionnelles
          <span className="text-muted-foreground text-sm font-normal">
            (pour 100g)
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {nutritionItems.map(item => (
            <div key={item.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`rounded p-1 ${item.color} text-white`}>
                    {item.icon}
                  </div>
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="font-semibold">
                  {item.value} {item.unit}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Progress value={item.percentage} className="h-2 flex-1" />
                <span className="text-muted-foreground w-12 text-xs">
                  {Math.round(item.percentage)}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Vitamines et minéraux si disponibles */}
        {(nutritionalInfo.vitamins || nutritionalInfo.minerals) && (
          <div className="mt-6 border-t pt-4">
            <h4 className="mb-3 font-medium">Vitamines et minéraux</h4>

            <div className="grid grid-cols-2 gap-4">
              {nutritionalInfo.vitamins && (
                <div>
                  <h5 className="text-muted-foreground mb-2 text-sm font-medium">
                    Vitamines
                  </h5>
                  <div className="space-y-1">
                    {Object.entries(nutritionalInfo.vitamins).map(
                      ([vitamin, value]) => (
                        <div
                          key={vitamin}
                          className="flex justify-between text-sm"
                        >
                          <span>{vitamin}</span>
                          <span>{value}mg</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {nutritionalInfo.minerals && (
                <div>
                  <h5 className="text-muted-foreground mb-2 text-sm font-medium">
                    Minéraux
                  </h5>
                  <div className="space-y-1">
                    {Object.entries(nutritionalInfo.minerals).map(
                      ([mineral, value]) => (
                        <div
                          key={mineral}
                          className="flex justify-between text-sm"
                        >
                          <span>{mineral}</span>
                          <span>{value}mg</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Note informative */}
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <p className="text-sm text-amber-800">
            <strong>📊 Note :</strong> Les valeurs nutritionnelles peuvent
            varier légèrement selon les conditions de culture et de
            transformation. Les pourcentages sont basés sur les apports
            journaliers recommandés pour un adulte.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
