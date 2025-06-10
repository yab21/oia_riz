import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations/contact";
import { ContactMessage } from "@/types/oia";
import { EmailService } from "@/lib/services/email-service";
import { ipAddress } from "@vercel/functions";

// Simulation d'une base de données - à remplacer par Sanity ou une vraie DB
const contactMessages: ContactMessage[] = [];

// Patterns suspects pour la détection de spam
const SPAM_PATTERNS = [
  /\b(viagra|cialis|casino|poker|lottery|winner|congratulations)\b/i,
  /\b(click here|visit now|act now|limited time)\b/i,
  /\b(free money|make money|earn \$|get rich)\b/i,
  /\b(nigerian prince|inheritance|million dollars)\b/i,
  /(http[s]?:\/\/[^\s]+){3,}/i, // Plus de 3 liens
  /(.)\1{10,}/i, // Caractères répétés plus de 10 fois
];

// Mots-clés suspects en français
const FRENCH_SPAM_PATTERNS = [
  /\b(argent facile|gagner de l'argent|cliquez ici|visitez maintenant)\b/i,
  /\b(casino|poker|loterie|gagnant|félicitations)\b/i,
  /\b(offre limitée|agissez maintenant|urgent|promotion)\b/i,
];

function detectSpam(text: string): boolean {
  const allPatterns = [...SPAM_PATTERNS, ...FRENCH_SPAM_PATTERNS];
  return allPatterns.some(pattern => pattern.test(text));
}

function validateRequestTiming(req: NextRequest): boolean {
  // Vérifier si la requête arrive trop rapidement (moins de 3 secondes)
  const userAgent = req.headers.get("user-agent") || "";
  const referer = req.headers.get("referer") || "";

  // Vérifications basiques
  if (!userAgent || userAgent.length < 10) return false;
  if (!referer || !referer.includes(req.nextUrl.origin)) return false;

  return true;
}

function sanitizeInput(input: string): string {
  // Nettoyer les entrées pour éviter les injections
  return input
    .replace(/<script[^>]*>.*?<\/script>/gi, "")
    .replace(/<[^>]*>/g, "")
    .trim();
}

export async function POST(request: NextRequest) {
  try {
    // Validation du timing et des headers
    if (!validateRequestTiming(request)) {
      console.warn("Suspicious request detected:", {
        ip: ipAddress(request),
        userAgent: request.headers.get("user-agent"),
        referer: request.headers.get("referer"),
        timestamp: new Date().toISOString(),
      });

      // Retourner une réponse normale pour ne pas alerter le bot
      return NextResponse.json(
        { success: true, message: "Message envoyé avec succès" },
        { status: 200 }
      );
    }

    const body = await request.json();

    // Validation côté serveur
    const validation = contactFormSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Données invalides",
          details: validation.error.issues,
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Vérification anti-spam : honeypot
    if (data.honeypot && data.honeypot.trim() !== "") {
      // Requête suspecte - honeypot rempli
      console.warn("Honeypot spam detected:", {
        ip: ipAddress(request),
        honeypot: data.honeypot,
        timestamp: new Date().toISOString(),
      });

      // Retourner une réponse normale pour ne pas alerter le bot
      return NextResponse.json(
        { success: true, message: "Message envoyé avec succès" },
        { status: 200 }
      );
    }

    // Nettoyer les entrées
    const sanitizedData = {
      ...data,
      firstName: sanitizeInput(data.firstName),
      lastName: sanitizeInput(data.lastName),
      message: sanitizeInput(data.message),
      organization: data.organization
        ? sanitizeInput(data.organization)
        : undefined,
    };

    // Détection de spam dans le contenu
    const contentToCheck = `${sanitizedData.firstName} ${sanitizedData.lastName} ${sanitizedData.message} ${sanitizedData.organization || ""}`;

    if (detectSpam(contentToCheck)) {
      console.warn("Content spam detected:", {
        ip: ipAddress(request),
        content: contentToCheck.substring(0, 100),
        timestamp: new Date().toISOString(),
      });

      // Retourner une réponse normale pour ne pas alerter le bot
      return NextResponse.json(
        { success: true, message: "Message envoyé avec succès" },
        { status: 200 }
      );
    }

    // Validation de l'email (vérification basique du domaine)
    const emailDomain = sanitizedData.email.split("@")[1];
    const suspiciousDomains = [
      "tempmail.org",
      "10minutemail.com",
      "guerrillamail.com",
    ];

    if (suspiciousDomains.includes(emailDomain)) {
      console.warn("Suspicious email domain detected:", {
        ip: ipAddress(request),
        email: sanitizedData.email,
        timestamp: new Date().toISOString(),
      });

      return NextResponse.json(
        {
          error: "Email invalide",
          message: "Veuillez utiliser une adresse email valide.",
        },
        { status: 400 }
      );
    }

    // Créer le message de contact
    const contactMessage: ContactMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      firstName: sanitizedData.firstName,
      lastName: sanitizedData.lastName,
      email: sanitizedData.email,
      phone: sanitizedData.phone,
      organization: sanitizedData.organization,
      subject: sanitizedData.subject,
      message: sanitizedData.message,
      acceptNewsletter: sanitizedData.acceptNewsletter || false,
      status: "nouveau",
      createdAt: new Date(),
      updatedAt: new Date(),
      // Métadonnées pour le suivi
      metadata: {
        ip: ipAddress(request) || "unknown",
        userAgent: request.headers.get("user-agent") || "unknown",
        referer: request.headers.get("referer") || "unknown",
      },
    };

    // Traitement des fichiers (si présents)
    if (body.attachments && Array.isArray(body.attachments)) {
      contactMessage.attachments = body.attachments
        .filter((file: any) => file.sanityAsset) // Seulement les fichiers uploadés avec succès
        .map((file: any) => ({
          name: file.sanityAsset.originalFilename,
          size: file.sanityAsset.size,
          type: file.sanityAsset.mimeType,
          url: file.sanityAsset.url,
          sanityId: file.sanityAsset._id,
        }));
    }

    // Sauvegarder le message (simulation)
    contactMessages.push(contactMessage);

    // TODO: Intégrer avec Sanity pour sauvegarder réellement

    console.log("Nouveau message de contact valide:", {
      id: contactMessage.id,
      email: contactMessage.email,
      subject: contactMessage.subject,
      timestamp: contactMessage.createdAt,
    });

    // Envoyer les emails de confirmation et notification
    try {
      // Email de confirmation au client
      const confirmationResult = await EmailService.sendContactConfirmation({
        to: contactMessage.email,
        firstName: contactMessage.firstName,
        lastName: contactMessage.lastName,
        subject: contactMessage.subject,
        message: contactMessage.message,
      });

      if (confirmationResult.success) {
        console.log(
          "Email de confirmation envoyé avec succès:",
          confirmationResult.messageId
        );
      } else {
        console.warn(
          "Échec de l'envoi de l'email de confirmation:",
          confirmationResult.error
        );
      }

      // Notification interne à l'équipe
      const notificationResult = await EmailService.sendContactNotification({
        contactMessage,
      });

      if (notificationResult.success) {
        console.log(
          "Notification interne envoyée avec succès:",
          notificationResult.messageId
        );
      } else {
        console.warn(
          "Échec de l'envoi de la notification interne:",
          notificationResult.error
        );
      }
    } catch (emailError) {
      // Les erreurs d'email ne doivent pas faire échouer la soumission du formulaire
      console.error("Erreur lors de l'envoi des emails:", emailError);
    }

    // Réponse de succès
    return NextResponse.json(
      {
        success: true,
        message:
          "Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.",
        id: contactMessage.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur lors du traitement du formulaire de contact:", error);

    return NextResponse.json(
      {
        error: "Erreur interne du serveur",
        message:
          "Une erreur s'est produite lors de l'envoi de votre message. Veuillez réessayer.",
      },
      { status: 500 }
    );
  }
}

// Endpoint pour récupérer les messages (admin seulement)
export async function GET(request: NextRequest) {
  // TODO: Ajouter l'authentification admin

  const url = new URL(request.url);
  const limit = parseInt(url.searchParams.get("limit") || "10");
  const offset = parseInt(url.searchParams.get("offset") || "0");

  const paginatedMessages = contactMessages
    .slice(offset, offset + limit)
    .map(msg => ({
      ...msg,
      // Ne pas exposer l'email complet pour la sécurité
      email: msg.email.replace(/(.{2}).*(@.*)/, "$1***$2"),
      // Ne pas exposer les métadonnées sensibles
      metadata: undefined,
    }));

  return NextResponse.json({
    messages: paginatedMessages,
    total: contactMessages.length,
    limit,
    offset,
  });
}
