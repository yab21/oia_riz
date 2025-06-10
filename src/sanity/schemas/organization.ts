import { defineField, defineType } from "sanity";

export default defineType({
  name: "organization",
  title: "Organisation",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom de l'organisation",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "mission",
      title: "Mission",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "vision",
      title: "Vision",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "values",
      title: "Valeurs",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "founded",
      title: "Date de création",
      type: "date",
    }),
    defineField({
      name: "headquarters",
      title: "Siège social",
      type: "object",
      fields: [
        {
          name: "street",
          title: "Adresse",
          type: "string",
        },
        {
          name: "city",
          title: "Ville",
          type: "string",
        },
        {
          name: "region",
          title: "Région",
          type: "string",
        },
        {
          name: "country",
          title: "Pays",
          type: "string",
          initialValue: "Côte d'Ivoire",
        },
        {
          name: "postalCode",
          title: "Code postal",
          type: "string",
        },
        {
          name: "coordinates",
          title: "Coordonnées GPS",
          type: "object",
          fields: [
            {
              name: "latitude",
              title: "Latitude",
              type: "number",
            },
            {
              name: "longitude",
              title: "Longitude",
              type: "number",
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "description",
    },
  },
});
