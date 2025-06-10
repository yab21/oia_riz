import * as React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Hr,
  Img,
  Preview,
} from "@react-email/components";
import { ContactSubject } from "@/types/oia";

interface ContactNotificationEmailProps {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  organization?: string;
  subject: ContactSubject;
  message: string;
  attachments?: Array<{
    name: string;
    url: string;
    size: number;
  }>;
  messageId: string;
}

const SUBJECT_LABELS: Record<ContactSubject, string> = {
  "information-produits": "Information produits",
  partenariat: "Partenariat",
  fournisseur: "Demande fournisseur",
  emploi: "Candidature emploi",
  presse: "Demande presse",
  autre: "Autre demande",
};

export function ContactNotificationEmail({
  firstName,
  lastName,
  email,
  phone,
  organization,
  subject,
  message,
  attachments,
  messageId,
}: ContactNotificationEmailProps) {
  return (
    <Html lang="fr">
      <Head />
      <Preview>
        Nouveau message de contact - {firstName} {lastName}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header */}
          <Section style={header}>
            <Text style={headerTitle}>🔔 Nouveau message de contact</Text>
            <Text style={headerSubtitle}>ID: {messageId}</Text>
          </Section>

          {/* Informations du contact */}
          <Section style={content}>
            <Text style={sectionTitle}>Informations du contact</Text>

            <Section style={infoBox}>
              <Text style={infoItem}>
                <strong>Nom :</strong> {firstName} {lastName}
              </Text>
              <Text style={infoItem}>
                <strong>Email :</strong> {email}
              </Text>
              {phone && (
                <Text style={infoItem}>
                  <strong>Téléphone :</strong> {phone}
                </Text>
              )}
              {organization && (
                <Text style={infoItem}>
                  <strong>Organisation :</strong> {organization}
                </Text>
              )}
              <Text style={infoItem}>
                <strong>Sujet :</strong> {SUBJECT_LABELS[subject]}
              </Text>
            </Section>

            <Hr style={hr} />

            {/* Message */}
            <Text style={sectionTitle}>Message</Text>

            <Section style={messageBox}>
              <Text style={messageContent}>{message}</Text>
            </Section>

            {/* Pièces jointes */}
            {attachments && attachments.length > 0 && (
              <>
                <Hr style={hr} />
                <Text style={sectionTitle}>
                  Pièces jointes ({attachments.length})
                </Text>

                <Section style={attachmentsBox}>
                  {attachments.map((attachment, index) => (
                    <Text key={index} style={attachmentItem}>
                      📎 <strong>{attachment.name}</strong> (
                      {Math.round(attachment.size / 1024)} KB)
                      <br />
                      <a href={attachment.url} style={attachmentLink}>
                        Télécharger
                      </a>
                    </Text>
                  ))}
                </Section>
              </>
            )}

            <Hr style={hr} />

            {/* Actions */}
            <Text style={sectionTitle}>Actions rapides</Text>

            <Section style={actionsBox}>
              <Button
                href={`mailto:${email}?subject=Re: ${SUBJECT_LABELS[subject]}`}
                style={primaryButton}
              >
                Répondre par email
              </Button>
            </Section>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              Cette notification a été générée automatiquement par le système de
              contact OIA RIZ.
            </Text>
            <Text style={footerText}>
              Reçu le{" "}
              {new Date().toLocaleDateString("fr-FR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: "#f6f9fc",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "20px 0 48px",
  marginBottom: "64px",
};

const header = {
  padding: "20px 30px",
  backgroundColor: "#1f2937",
  textAlign: "center" as const,
};

const headerTitle = {
  fontSize: "20px",
  fontWeight: "bold",
  color: "#ffffff",
  margin: "0 0 8px",
};

const headerSubtitle = {
  fontSize: "14px",
  color: "#9ca3af",
  margin: "0",
};

const content = {
  padding: "30px",
};

const sectionTitle = {
  fontSize: "18px",
  fontWeight: "bold",
  color: "#1f2937",
  margin: "0 0 16px",
  borderBottom: "2px solid #22C55E",
  paddingBottom: "8px",
};

const infoBox = {
  backgroundColor: "#f9fafb",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  padding: "20px",
  margin: "0 0 20px",
};

const infoItem = {
  fontSize: "14px",
  lineHeight: "1.5",
  color: "#374151",
  margin: "0 0 8px",
};

const messageBox = {
  backgroundColor: "#fef3c7",
  border: "1px solid #f59e0b",
  borderRadius: "8px",
  padding: "20px",
  margin: "0 0 20px",
};

const messageContent = {
  fontSize: "16px",
  lineHeight: "1.6",
  color: "#92400e",
  margin: "0",
  whiteSpace: "pre-wrap" as const,
};

const attachmentsBox = {
  backgroundColor: "#eff6ff",
  border: "1px solid #3b82f6",
  borderRadius: "8px",
  padding: "20px",
  margin: "0 0 20px",
};

const attachmentItem = {
  fontSize: "14px",
  lineHeight: "1.5",
  color: "#1e40af",
  margin: "0 0 12px",
};

const attachmentLink = {
  color: "#2563eb",
  textDecoration: "underline",
  fontSize: "12px",
};

const actionsBox = {
  textAlign: "center" as const,
  margin: "20px 0",
};

const primaryButton = {
  backgroundColor: "#22C55E",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 24px",
  margin: "0 8px 8px 0",
};

const hr = {
  borderColor: "#e5e7eb",
  margin: "20px 0",
};

const footer = {
  padding: "20px 30px",
  backgroundColor: "#f9fafb",
  borderTop: "1px solid #e5e7eb",
  textAlign: "center" as const,
};

const footerText = {
  fontSize: "12px",
  lineHeight: "1.5",
  color: "#6b7280",
  margin: "0 0 4px",
};

export default ContactNotificationEmail;
