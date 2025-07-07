import dotenv from "dotenv";
import { createClient } from "@sanity/client";

dotenv.config({ path: ".env.local" });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
  token: process.env.SANITY_API_READ_TOKEN,
  useCdn: false,
});

async function fixProductCategory() {
  try {
    console.log("🔍 Diagnostic du problème de catégorie...");

    // 1. Vérifier le produit riz-local
    const rizLocal = await client.fetch(`
      *[_type == "product" && slug.current == "riz-local"][0] {
        _id,
        name,
        "slug": slug.current,
        category,
        isActive
      }
    `);

    console.log("📦 Produit riz-local:", rizLocal);

    // 2. Tester la requête de filtrage par catégorie
    console.log("\n🔍 Test de filtrage par catégorie...");

    const categoryValue = rizLocal?.category;
    console.log(`Catégorie du produit: "${categoryValue}"`);

    // Test avec la valeur exacte
    const productsWithExactCategory = await client.fetch(
      `
      *[_type == "product" && isActive == true && category == $category] {
        _id,
        name,
        "slug": slug.current,
        category
      }
    `,
      { category: categoryValue }
    );

    console.log(
      `Produits trouvés avec catégorie "${categoryValue}":`,
      productsWithExactCategory.length
    );

    // Test avec "riz-blanc" (URL)
    const productsWithUrlCategory = await client.fetch(
      `
      *[_type == "product" && isActive == true && category == $category] {
        _id,
        name,
        "slug": slug.current,
        category
      }
    `,
      { category: "riz-blanc" }
    );

    console.log(
      `Produits trouvés avec catégorie "riz-blanc":`,
      productsWithUrlCategory.length
    );

    // Test avec "Riz Blanc" (format affiché)
    const productsWithDisplayCategory = await client.fetch(
      `
      *[_type == "product" && isActive == true && category == $category] {
        _id,
        name,
        "slug": slug.current,
        category
      }
    `,
      { category: "Riz Blanc" }
    );

    console.log(
      `Produits trouvés avec catégorie "Riz Blanc":`,
      productsWithDisplayCategory.length
    );

    // 3. Lister toutes les catégories uniques
    console.log("\n📋 Toutes les catégories disponibles:");
    const allCategories = await client.fetch(`
      *[_type == "product" && isActive == true] {
        category
      } | order(category asc)
    `);

    const uniqueCategories = [
      ...new Set(allCategories.map((item: any) => item.category)),
    ];
    uniqueCategories.forEach((cat, index) => {
      console.log(`${index + 1}. "${cat}"`);
    });

    // 4. Proposer une correction si nécessaire
    if (productsWithUrlCategory.length === 0 && categoryValue) {
      console.log("\n🔧 Correction suggérée:");
      console.log(
        `La catégorie "${categoryValue}" ne correspond pas à "riz-blanc" dans l'URL`
      );

      // Créer un mapping de catégories
      const categoryMapping: Record<string, string> = {
        "Riz Blanc": "riz-blanc",
        "Riz Parfumé": "riz-parfume",
        "Riz Étuvé": "riz-etuve",
        "Riz Complet": "riz-complet",
        "Riz Bio": "riz-bio",
      };

      const expectedSlug = categoryMapping[categoryValue];
      if (expectedSlug) {
        console.log(
          `La catégorie "${categoryValue}" devrait correspondre à l'URL "?category=${expectedSlug}"`
        );
      }
    }
  } catch (error) {
    console.error("❌ Erreur:", error);
  }
}

fixProductCategory();
