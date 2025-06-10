import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Produit",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom du produit",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description courte",
      type: "text",
      rows: 3,
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "longDescription",
      title: "Description détaillée",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Riz blanc", value: "riz-blanc" },
          { title: "Riz parfumé", value: "riz-parfume" },
          { title: "Riz étuvé", value: "riz-etuve" },
          { title: "Riz complet", value: "riz-complet" },
          { title: "Riz bio", value: "riz-bio" },
        ],
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "formats",
      title: "Formats disponibles",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "weight",
              title: "Poids",
              type: "number",
              validation: Rule => Rule.required().positive(),
            },
            {
              name: "unit",
              title: "Unité",
              type: "string",
              options: {
                list: [
                  { title: "Kilogrammes", value: "kg" },
                  { title: "Grammes", value: "g" },
                ],
              },
              initialValue: "kg",
            },
            {
              name: "packaging",
              title: "Emballage",
              type: "string",
              options: {
                list: [
                  { title: "Sac", value: "sac" },
                  { title: "Boîte", value: "boite" },
                  { title: "Sachet", value: "sachet" },
                ],
              },
            },
            {
              name: "price",
              title: "Prix",
              type: "number",
            },
            {
              name: "currency",
              title: "Devise",
              type: "string",
              options: {
                list: [
                  { title: "Franc CFA (XOF)", value: "XOF" },
                  { title: "Euro (EUR)", value: "EUR" },
                  { title: "Dollar US (USD)", value: "USD" },
                ],
              },
              initialValue: "XOF",
            },
          ],
          preview: {
            select: {
              weight: "weight",
              unit: "unit",
              packaging: "packaging",
              price: "price",
              currency: "currency",
            },
            prepare({ weight, unit, packaging, price, currency }) {
              return {
                title: `${weight}${unit} - ${packaging}`,
                subtitle: price ? `${price} ${currency}` : "Prix non défini",
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "certifications",
      title: "Certifications",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Nom de la certification",
              type: "string",
              validation: Rule => Rule.required(),
            },
            {
              name: "description",
              title: "Description",
              type: "text",
            },
            {
              name: "logo",
              title: "Logo",
              type: "image",
            },
            {
              name: "issuer",
              title: "Organisme émetteur",
              type: "string",
              validation: Rule => Rule.required(),
            },
            {
              name: "validUntil",
              title: "Valide jusqu'au",
              type: "date",
            },
          ],
          preview: {
            select: {
              title: "name",
              subtitle: "issuer",
              media: "logo",
            },
          },
        },
      ],
    }),
    defineField({
      name: "nutritionalInfo",
      title: "Informations nutritionnelles",
      type: "object",
      fields: [
        {
          name: "caloriesPer100g",
          title: "Calories pour 100g",
          type: "number",
        },
        {
          name: "protein",
          title: "Protéines (g)",
          type: "number",
        },
        {
          name: "carbohydrates",
          title: "Glucides (g)",
          type: "number",
        },
        {
          name: "fat",
          title: "Lipides (g)",
          type: "number",
        },
        {
          name: "fiber",
          title: "Fibres (g)",
          type: "number",
        },
        {
          name: "vitamins",
          title: "Vitamines",
          type: "object",
          fields: [
            { name: "vitaminA", title: "Vitamine A (μg)", type: "number" },
            { name: "vitaminB1", title: "Vitamine B1 (mg)", type: "number" },
            { name: "vitaminB2", title: "Vitamine B2 (mg)", type: "number" },
            { name: "vitaminB3", title: "Vitamine B3 (mg)", type: "number" },
            { name: "vitaminE", title: "Vitamine E (mg)", type: "number" },
          ],
        },
        {
          name: "minerals",
          title: "Minéraux",
          type: "object",
          fields: [
            { name: "iron", title: "Fer (mg)", type: "number" },
            { name: "calcium", title: "Calcium (mg)", type: "number" },
            { name: "magnesium", title: "Magnésium (mg)", type: "number" },
            { name: "phosphorus", title: "Phosphore (mg)", type: "number" },
            { name: "potassium", title: "Potassium (mg)", type: "number" },
          ],
        },
      ],
    }),
    defineField({
      name: "images",
      title: "Images du produit",
      type: "array",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
    }),
    defineField({
      name: "isActive",
      title: "Produit actif",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category",
      media: "images.0",
    },
  },
});
