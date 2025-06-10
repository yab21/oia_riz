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

interface ContactConfirmationEmailProps {
  firstName: string;
  lastName: string;
  subject: string;
  message: string;
}

export function ContactConfirmationEmail({
  firstName,
  lastName,
  subject,
  message,
}: ContactConfirmationEmailProps) {
  return (
    <Html lang="fr">
      <Head />
      <Preview>Confirmation de réception de votre message - OIA RIZ</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Header avec logo */}
          <Section style={header}>
            <Img
              src="https://your-domain.com/images/logo-oia-riz.png"
              width="120"
              height="40"
              alt="OIA RIZ"
              style={logo}
            />
          </Section>

          {/* Contenu principal */}
          <Section style={content}>
            <Text style={title}>Merci pour votre message !</Text>

            <Text style={paragraph}>
              Bonjour {firstName} {lastName},
            </Text>

            <Text style={paragraph}>
              Nous avons bien reçu votre message concernant "{subject}" et nous
              vous en remercions.
            </Text>

            <Text style={paragraph}>
              Notre équipe examine votre demande et vous répondra dans les plus
              brefs délais, généralement sous 24 heures ouvrées.
            </Text>

            {/* Récapitulatif du message */}
            <Section style={messageBox}>
              <Text style={messageTitle}>Récapitulatif de votre message :</Text>
              <Text style={messageContent}>
                {message.length > 200
                  ? `${message.substring(0, 200)}...`
                  : message}
              </Text>
            </Section>

            <Hr style={hr} />

            <Text style={paragraph}>
              En attendant, n'hésitez pas à découvrir notre gamme de riz 100%
              ivoirien sur notre site web.
            </Text>

            <Button href="https://your-domain.com/produits" style={button}>
              Découvrir nos produits
            </Button>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Text style={footerText}>
              OIA RIZ - Riz 100% ivoirien, qualité garantie
            </Text>
            <Text style={footerText}>
              Cocody, Riviera Golf - Abidjan, Côte d'Ivoire
            </Text>
            <Text style={footerText}>
              Tél: +225 27 20 30 40 50 | Email: contact@oia-riz.ci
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
  backgroundColor: "#22C55E",
};

const logo = {
  margin: "0 auto",
};

const content = {
  padding: "30px",
};

const title = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#1f2937",
  margin: "0 0 20px",
};

const paragraph = {
  fontSize: "16px",
  lineHeight: "1.6",
  color: "#374151",
  margin: "0 0 16px",
};

const messageBox = {
  backgroundColor: "#f9fafb",
  border: "1px solid #e5e7eb",
  borderRadius: "8px",
  padding: "20px",
  margin: "20px 0",
};

const messageTitle = {
  fontSize: "14px",
  fontWeight: "bold",
  color: "#6b7280",
  margin: "0 0 10px",
  textTransform: "uppercase" as const,
};

const messageContent = {
  fontSize: "14px",
  lineHeight: "1.5",
  color: "#4b5563",
  margin: "0",
  fontStyle: "italic",
};

const button = {
  backgroundColor: "#22C55E",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "12px 24px",
  margin: "20px 0",
};

const hr = {
  borderColor: "#e5e7eb",
  margin: "20px 0",
};

const footer = {
  padding: "20px 30px",
  backgroundColor: "#f9fafb",
  borderTop: "1px solid #e5e7eb",
};

const footerText = {
  fontSize: "12px",
  lineHeight: "1.5",
  color: "#6b7280",
  margin: "0 0 4px",
  textAlign: "center" as const,
};

export default ContactConfirmationEmail;
