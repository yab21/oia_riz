import { defineField, defineType } from "sanity";

export default defineType({
  name: "orgMember",
  title: "Membre de l'Organisation",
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
      title: "Niveau hiérarchique",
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
      description:
        "Région de responsabilité (pour les présidents régionaux et coordinateurs)",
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
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Texte alternatif",
        },
      ],
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "email",
    }),
    defineField({
      name: "phone",
      title: "Téléphone",
      type: "string",
    }),
    defineField({
      name: "startDate",
      title: "Date de début",
      type: "date",
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: "isActive",
      title: "Actif",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Ordre d'affichage",
      type: "number",
      description:
        "Ordre d'affichage dans l'organigramme (plus petit = plus haut)",
    }),
  ],
  preview: {
    select: {
      firstName: "firstName",
      lastName: "lastName",
      position: "position",
      level: "level",
      photo: "photo",
    },
    prepare(selection) {
      const { firstName, lastName, position, level, photo } = selection;
      const levelLabels = {
        "president-ca": "Président CA",
        "bureau-executif": "Bureau Exécutif",
        "president-regional": "Président Régional",
        "membre-ca": "Membre CA",
        coordinateur: "Coordinateur",
      };

      return {
        title: `${firstName} ${lastName}`,
        subtitle: `${position} - ${levelLabels[level as keyof typeof levelLabels] || level}`,
        media: photo,
      };
    },
  },
  orderings: [
    {
      title: "Niveau hiérarchique",
      name: "levelOrder",
      by: [
        { field: "level", direction: "asc" },
        { field: "order", direction: "asc" },
        { field: "lastName", direction: "asc" },
      ],
    },
    {
      title: "Nom",
      name: "nameOrder",
      by: [
        { field: "lastName", direction: "asc" },
        { field: "firstName", direction: "asc" },
      ],
    },
  ],
});
