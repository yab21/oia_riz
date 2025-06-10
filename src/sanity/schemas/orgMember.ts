import { defineField, defineType } from "sanity";

export default defineType({
  name: "orgMember",
  title: "Membre de l'organisation",
  type: "document",
  fields: [
    defineField({
      name: "firstName",
      title: "Prénom",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "lastName",
      title: "Nom de famille",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "position",
      title: "Poste",
      type: "string",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "level",
      title: "Niveau organisationnel",
      type: "string",
      options: {
        list: [
          {
            title: "Président du Conseil d'Administration",
            value: "president-ca",
          },
          { title: "Membre du Bureau Exécutif", value: "bureau-executif" },
          { title: "Président Régional", value: "president-regional" },
          { title: "Membre du Conseil d'Administration", value: "membre-ca" },
          { title: "Coordinateur", value: "coordinateur" },
        ],
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "region",
      title: "Région",
      type: "string",
      description: "Région de responsabilité (pour les postes régionaux)",
    }),
    defineField({
      name: "bio",
      title: "Biographie",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "contact",
      title: "Informations de contact",
      type: "object",
      fields: [
        {
          name: "email",
          title: "Email",
          type: "email",
        },
        {
          name: "phone",
          title: "Téléphone",
          type: "string",
        },
      ],
    }),
    defineField({
      name: "startDate",
      title: "Date de début",
      type: "date",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "isActive",
      title: "Membre actif",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      firstName: "firstName",
      lastName: "lastName",
      position: "position",
      media: "photo",
    },
    prepare({ firstName, lastName, position, media }) {
      return {
        title: `${firstName} ${lastName}`,
        subtitle: position,
        media,
      };
    },
  },
});
