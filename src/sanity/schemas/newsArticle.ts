import { defineField, defineType } from "sanity";

export default defineType({
  name: "newsArticle",
  title: "Article d'actualité",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Résumé",
      type: "text",
      rows: 3,
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "content",
      title: "Contenu",
      type: "array",
      of: [
        {
          type: "block",
        },
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
    }),
    defineField({
      name: "featuredImage",
      title: "Image à la une",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "author",
      title: "Auteur",
      type: "object",
      fields: [
        {
          name: "name",
          title: "Nom",
          type: "string",
          validation: Rule => Rule.required(),
        },
        {
          name: "role",
          title: "Rôle",
          type: "string",
        },
        {
          name: "bio",
          title: "Biographie",
          type: "text",
        },
        {
          name: "avatar",
          title: "Avatar",
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
    }),
    defineField({
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Actualités", value: "actualites" },
          { title: "Événements", value: "evenements" },
          { title: "Partenariats", value: "partenariats" },
          { title: "Innovations", value: "innovations" },
          { title: "Communauté", value: "communaute" },
        ],
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Mots-clés",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      type: "datetime",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "isPublished",
      title: "Publié",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      fields: [
        {
          name: "title",
          title: "Titre SEO",
          type: "string",
          description:
            "Titre pour les moteurs de recherche (si différent du titre principal)",
        },
        {
          name: "description",
          title: "Description SEO",
          type: "text",
          rows: 2,
          description: "Description pour les moteurs de recherche",
        },
        {
          name: "keywords",
          title: "Mots-clés SEO",
          type: "array",
          of: [{ type: "string" }],
        },
        {
          name: "ogImage",
          title: "Image Open Graph",
          type: "image",
          description: "Image pour le partage sur les réseaux sociaux",
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "featuredImage",
      category: "category",
    },
    prepare({ title, author, media, category }) {
      return {
        title,
        subtitle: `${category} • Par ${author}`,
        media,
      };
    },
  },
});
