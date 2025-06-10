import { Resend } from "resend";
import { render } from "@react-email/components";
import { ContactConfirmationEmail } from "@/emails/contact-confirmation";
import { ContactNotificationEmail } from "@/emails/contact-notification";
import { ContactMessage, ContactSubject } from "@/types/oia";

// Initialiser Resend avec la clé API
const resend = new Resend(process.env.RESEND_API_KEY);

interface SendContactConfirmationParams {
  to: string;
  firstName: string;
  lastName: string;
  subject: ContactSubject;
  message: string;
}

interface SendContactNotificationParams {
  contactMessage: ContactMessage;
}

export class EmailService {
  /**
   * Envoie un email de confirmation au client
   */
  static async sendContactConfirmation({
    to,
    firstName,
    lastName,
    subject,
    message,
  }: SendContactConfirmationParams) {
    try {
      if (!process.env.RESEND_API_KEY) {
        console.warn("RESEND_API_KEY non configurée, email non envoyé");
        return { success: false, error: "Configuration email manquante" };
      }

      // Rendre le template React en HTML
      const emailHtml = await render(
        ContactConfirmationEmail({
          firstName,
          lastName,
          subject,
          message,
        })
      );

      // Envoyer l'email
      const result = await resend.emails.send({
        from: "OIA RIZ <contact@oia-riz.ci>",
        to: [to],
        subject: "Confirmation de réception de votre message - OIA RIZ",
        html: emailHtml,
        replyTo: "contact@oia-riz.ci",
      });

      console.log("Email de confirmation envoyé:", {
        to,
        messageId: result.data?.id,
      });

      return { success: true, messageId: result.data?.id };
    } catch (error) {
      console.error(
        "Erreur lors de l'envoi de l'email de confirmation:",
        error
      );
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erreur inconnue",
      };
    }
  }

  /**
   * Envoie une notification interne à l'équipe OIA RIZ
   */
  static async sendContactNotification({
    contactMessage,
  }: SendContactNotificationParams) {
    try {
      if (!process.env.RESEND_API_KEY) {
        console.warn("RESEND_API_KEY non configurée, notification non envoyée");
        return { success: false, error: "Configuration email manquante" };
      }

      // Rendre le template React en HTML
      const emailHtml = await render(
        ContactNotificationEmail({
          firstName: contactMessage.firstName,
          lastName: contactMessage.lastName,
          email: contactMessage.email,
          phone: contactMessage.phone,
          organization: contactMessage.organization,
          subject: contactMessage.subject,
          message: contactMessage.message,
          messageId: contactMessage.id,
        })
      );

      // Déterminer les destinataires selon le sujet
      const recipients = this.getNotificationRecipients(contactMessage.subject);

      // Envoyer l'email
      const result = await resend.emails.send({
        from: "Système OIA RIZ <system@oia-riz.ci>",
        to: recipients,
        subject: `Nouveau contact: ${contactMessage.firstName} ${contactMessage.lastName} (${this.getSubjectLabel(contactMessage.subject)})`,
        html: emailHtml,
        replyTo: contactMessage.email,
      });

      console.log("Notification interne envoyée:", {
        contactId: contactMessage.id,
        recipients,
        messageId: result.data?.id,
      });

      return { success: true, messageId: result.data?.id };
    } catch (error) {
      console.error(
        "Erreur lors de l'envoi de la notification interne:",
        error
      );
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erreur inconnue",
      };
    }
  }

  /**
   * Détermine les destinataires selon le sujet du message
   */
  private static getNotificationRecipients(subject: ContactSubject): string[] {
    const baseRecipients = ["contact@oia-riz.ci"];

    switch (subject) {
      case "partenariat":
        return [...baseRecipients, "partenariats@oia-riz.ci"];
      case "emploi":
        return [...baseRecipients, "rh@oia-riz.ci"];
      case "fournisseur":
        return [...baseRecipients, "achats@oia-riz.ci"];
      case "presse":
        return [...baseRecipients, "communication@oia-riz.ci"];
      case "information-produits":
        return [...baseRecipients, "commercial@oia-riz.ci"];
      default:
        return baseRecipients;
    }
  }

  /**
   * Retourne le libellé du sujet
   */
  private static getSubjectLabel(subject: ContactSubject): string {
    const labels: Record<ContactSubject, string> = {
      "information-produits": "Information produits",
      partenariat: "Partenariat",
      fournisseur: "Demande fournisseur",
      emploi: "Candidature emploi",
      presse: "Demande presse",
      autre: "Autre demande",
    };

    return labels[subject];
  }

  /**
   * Teste la configuration email
   */
  static async testEmailConfiguration(): Promise<boolean> {
    try {
      if (!process.env.RESEND_API_KEY) {
        return false;
      }

      // Test simple avec Resend
      const result = await resend.emails.send({
        from: "Test OIA RIZ <test@oia-riz.ci>",
        to: ["test@example.com"],
        subject: "Test de configuration email",
        html: "<p>Test de configuration réussi</p>",
      });

      return !!result.data?.id;
    } catch (error) {
      console.error("Test de configuration email échoué:", error);
      return false;
    }
  }
}
