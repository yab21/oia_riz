import { z } from "zod";
import { ContactSubject } from "@/types/oia";

// Schéma pour l'étape 1 : Informations personnelles
export const personalInfoSchema = z.object({
  firstName: z
    .string()
    .min(2, "Le prénom doit contenir au moins 2 caractères")
    .max(50, "Le prénom ne peut pas dépasser 50 caractères")
    .regex(
      /^[a-zA-ZÀ-ÿ\s-']+$/,
      "Le prénom ne peut contenir que des lettres, espaces, tirets et apostrophes"
    ),

  lastName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50, "Le nom ne peut pas dépasser 50 caractères")
    .regex(
      /^[a-zA-ZÀ-ÿ\s-']+$/,
      "Le nom ne peut contenir que des lettres, espaces, tirets et apostrophes"
    ),

  email: z
    .string()
    .email("Veuillez entrer une adresse email valide")
    .max(100, "L'email ne peut pas dépasser 100 caractères"),

  phone: z
    .string()
    .optional()
    .refine(val => {
      if (!val) return true; // Optionnel
      // Format ivoirien : +225 XX XX XX XX XX ou 0X XX XX XX XX
      const phoneRegex =
        /^(\+225\s?)?[0-9]{2}\s?[0-9]{2}\s?[0-9]{2}\s?[0-9]{2}\s?[0-9]{2}$/;
      return phoneRegex.test(val.replace(/\s/g, ""));
    }, "Veuillez entrer un numéro de téléphone valide (format ivoirien)"),
});

// Schéma pour l'étape 2 : Détails du contact
export const contactDetailsSchema = z.object({
  organization: z
    .string()
    .max(100, "Le nom de l'organisation ne peut pas dépasser 100 caractères")
    .optional(),

  subject: z.enum(
    [
      "information-produits",
      "partenariat",
      "fournisseur",
      "emploi",
      "presse",
      "autre",
    ] as const,
    {
      errorMap: () => ({ message: "Veuillez sélectionner un sujet" }),
    }
  ),

  message: z
    .string()
    .min(10, "Le message doit contenir au moins 10 caractères")
    .max(2000, "Le message ne peut pas dépasser 2000 caractères"),
});

// Schéma pour l'étape 3 : Fichiers et confirmation
export const attachmentsSchema = z.object({
  attachments: z
    .array(z.instanceof(File))
    .max(3, "Vous ne pouvez joindre que 3 fichiers maximum")
    .optional(),

  acceptTerms: z
    .boolean()
    .refine(
      val => val === true,
      "Vous devez accepter les conditions d'utilisation"
    ),

  acceptNewsletter: z.boolean().optional(),

  // Champ honeypot pour la protection anti-spam
  honeypot: z.string().max(0, "Ce champ doit rester vide").optional(),
});

// Schéma complet du formulaire
export const contactFormSchema = personalInfoSchema
  .merge(contactDetailsSchema)
  .merge(attachmentsSchema);

// Types TypeScript inférés
export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
export type ContactDetailsFormData = z.infer<typeof contactDetailsSchema>;
export type AttachmentsFormData = z.infer<typeof attachmentsSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;

// Validation par étape
export const validateStep = (step: number, data: Partial<ContactFormData>) => {
  switch (step) {
    case 1:
      return personalInfoSchema.safeParse(data);
    case 2:
      return contactDetailsSchema.safeParse(data);
    case 3:
      return attachmentsSchema.safeParse(data);
    default:
      return { success: false, error: { issues: [] } };
  }
};

// Validation complète
export const validateCompleteForm = (data: ContactFormData) => {
  return contactFormSchema.safeParse(data);
};

// Constantes pour les sujets de contact
export const CONTACT_SUBJECTS: Record<ContactSubject, string> = {
  "information-produits": "Informations sur les produits",
  partenariat: "Proposition de partenariat",
  fournisseur: "Devenir fournisseur",
  emploi: "Opportunités d'emploi",
  presse: "Demande presse/média",
  autre: "Autre demande",
};

// Constantes pour les types de fichiers acceptés
export const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Validation des fichiers
export const validateFile = (file: File) => {
  const errors: string[] = [];

  if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
    errors.push(
      "Type de fichier non supporté. Formats acceptés : PDF, DOC, DOCX, JPG, PNG, WEBP"
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    errors.push("Le fichier ne peut pas dépasser 5MB");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
