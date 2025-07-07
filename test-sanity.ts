import { client } from "./src/lib/sanity/client";

async function testSanityConnection() {
  try {
    console.log("🔍 Test de connexion Sanity...");

    // Test de connexion basique
    const projectInfo = await client.fetch(
      '*[_type == "sanity.imageAsset"][0]'
    );
    console.log("✅ Connexion Sanity réussie");

    // Lister tous les produits
    console.log("\n📦 Produits existants:");
    const products = await client.fetch(`
      *[_type == "product"] {
        _id,
        name,
        "slug": slug.current,
        category,
        isActive
      }
    `);

    if (products.length === 0) {
      console.log("❌ Aucun produit trouvé dans Sanity");
    } else {
      products.forEach((product: any) => {
        console.log(
          `- ${product.name} (slug: ${product.slug || "MANQUANT"}, actif: ${product.isActive})`
        );
      });
    }

    // Test spécifique pour "riz-local"
    console.log('\n🔍 Recherche du produit "riz-local":');
    const rizLocal = await client.fetch(`
      *[_type == "product" && slug.current == "riz-local"][0] {
        _id,
        name,
        "slug": slug.current,
        category,
        isActive
      }
    `);

    if (rizLocal) {
      console.log('✅ Produit "riz-local" trouvé:', rizLocal);
    } else {
      console.log('❌ Produit "riz-local" non trouvé');

      // Chercher des produits similaires
      const similarProducts = await client.fetch(`
        *[_type == "product" && name match "*riz*"] {
          _id,
          name,
          "slug": slug.current,
          category,
          isActive
        }
      `);

      if (similarProducts.length > 0) {
        console.log("🔍 Produits similaires trouvés:");
        similarProducts.forEach((product: any) => {
          console.log(
            `- ${product.name} (slug: ${product.slug || "MANQUANT"})`
          );
        });
      }
    }
  } catch (error) {
    console.error("❌ Erreur lors du test Sanity:", error);
  }
}

testSanityConnection();
