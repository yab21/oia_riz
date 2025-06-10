import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemas";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      structure: S =>
        S.list()
          .title("Contenu OIA RIZ")
          .items([
            // Organisation (singleton)
            S.listItem()
              .title("Organisation")
              .id("organization")
              .child(
                S.document()
                  .schemaType("organization")
                  .documentId("organization")
                  .title("Informations de l'organisation")
              ),

            // Membres de l'organisation
            S.listItem()
              .title("Membres de l'organisation")
              .schemaType("orgMember")
              .child(S.documentTypeList("orgMember").title("Membres")),

            // Produits
            S.listItem()
              .title("Produits")
              .schemaType("product")
              .child(S.documentTypeList("product").title("Produits")),

            // Articles d'actualités
            S.listItem()
              .title("Actualités")
              .schemaType("newsArticle")
              .child(
                S.documentTypeList("newsArticle")
                  .title("Articles")
                  .filter('_type == "newsArticle"')
                  .defaultOrdering([
                    { field: "publishedAt", direction: "desc" },
                  ])
              ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
