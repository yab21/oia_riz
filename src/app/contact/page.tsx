"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  Send,
  Building2,
  Users,
  Handshake,
  MessageSquare,
  ArrowRight,
  CheckCircle,
  LucideIcon,
} from "lucide-react";

// Types
interface ContactInfo {
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

interface ContactMethod {
  title: string;
  description: string;
  icon: LucideIcon;
  action: string;
  href: string;
}

// Composant pour les cartes de contact
const ContactCard = ({
  contact,
  index,
}: {
  contact: ContactInfo;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
    whileHover={{
      y: -5,
      scale: 1.02,
      transition: { duration: 0.2 },
    }}
  >
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    <div className="relative">
      <motion.div
        className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg"
        whileHover={{
          scale: 1.1,
          rotate: 5,
          transition: { duration: 0.2 },
        }}
      >
        <contact.icon className="h-6 w-6 text-white" />
      </motion.div>

      <h3 className="mb-3 text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-emerald-800">
        {contact.title}
      </h3>

      <p className="mb-4 text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
        {contact.description}
      </p>

      <div className="space-y-2">
        {contact.details.map((detail, idx) => (
          <motion.div
            key={idx}
            className="flex items-center gap-2 text-sm text-gray-600"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <CheckCircle className="h-4 w-4 text-emerald-600" />
            <span>{detail}</span>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Floating element */}
    <motion.div
      className="absolute top-2 right-2 h-4 w-4 rounded-full bg-emerald-500/20"
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.3, 0.8, 0.3],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: index * 0.3,
      }}
    />
  </motion.div>
);

// Composant pour les méthodes de contact
const ContactMethodCard = ({
  method,
  index,
}: {
  method: ContactMethod;
  index: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl"
    whileHover={{
      y: -5,
      scale: 1.02,
      transition: { duration: 0.2 },
    }}
  >
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

    <div className="relative">
      <motion.div
        className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg"
        whileHover={{
          scale: 1.1,
          rotate: 5,
          transition: { duration: 0.2 },
        }}
      >
        <method.icon className="h-6 w-6 text-white" />
      </motion.div>

      <h3 className="mb-2 text-lg font-semibold text-gray-900 transition-colors duration-300 group-hover:text-emerald-800">
        {method.title}
      </h3>

      <p className="mb-4 text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
        {method.description}
      </p>

      <Button
        asChild
        size="sm"
        className="w-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/25"
      >
        <Link
          href={method.href}
          className="flex items-center justify-center gap-2"
        >
          <span>{method.action}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>

    {/* Floating element */}
    <motion.div
      className="absolute top-2 right-2 h-4 w-4 rounded-full bg-emerald-500/20"
      animate={{
        scale: [1, 1.5, 1],
        opacity: [0.3, 0.8, 0.3],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay: index * 0.3,
      }}
    />
  </motion.div>
);

export default function ContactPage() {
  const contactInfos: ContactInfo[] = [
    {
      title: "Informations Générales",
      description:
        "Contactez-nous pour toute question concernant nos produits et services.",
      icon: Building2,
      details: [
        "Organisation Interprofessionnelle Agricole",
        "Spécialisée dans la filière riz",
        "Promotion du riz local ivoirien",
        "Qualité et traçabilité garanties",
      ],
    },
    {
      title: "Support Client",
      description: "Notre équipe est disponible pour vous accompagner.",
      icon: Users,
      details: [
        "Assistance technique",
        "Conseils en production",
        "Support commercial",
        "Formation des producteurs",
      ],
    },
    {
      title: "Partenariats",
      description: "Développons ensemble la filière riz ivoirienne.",
      icon: Handshake,
      details: [
        "Collaboration avec les producteurs",
        "Partenariats institutionnels",
        "Accords commerciaux",
        "Projets de développement",
      ],
    },
  ];

  const contactMethods: ContactMethod[] = [
    {
      title: "Email",
      description: "Envoyez-nous un message pour toute question ou demande.",
      icon: Mail,
      action: "Envoyer un email",
      href: "mailto:oia.riz@gmail.com",
    },
    {
      title: "Téléphone",
      description: "Appelez-nous directement pour un contact immédiat.",
      icon: Phone,
      action: "Nous appeler",
      href: "tel:+2250574145456",
    },
    {
      title: "Formulaire",
      description: "Utilisez notre formulaire de contact en ligne.",
      icon: MessageSquare,
      action: "Remplir le formulaire",
      href: "#contact-form",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700 py-24 text-white">
        {/* Animated background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-white/5 blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <MessageSquare className="h-10 w-10" />
            </motion.div>

            <motion.h1
              className="mb-6 text-5xl font-bold md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Contactez-nous
            </motion.h1>

            <motion.p
              className="text-xl leading-relaxed text-white/90 md:text-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Nous sommes là pour vous accompagner dans tous vos projets liés à
              la filière riz ivoirienne.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.span
              className="mb-6 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Notre Organisation
            </motion.span>

            <motion.h2
              className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              À Propos d&apos;OIA RIZ
            </motion.h2>

            <motion.p
              className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              OIA-RIZ est une organisation interprofessionnelle agricole dédiée
              à la promotion et au développement de la filière riz en Côte
              d&apos;Ivoire.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {contactInfos.map((contact, index) => (
              <ContactCard key={index} contact={contact} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.span
              className="mb-6 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Nos Méthodes de Contact
            </motion.span>

            <motion.h2
              className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Comment Nous Contacter
            </motion.h2>

            <motion.p
              className="mx-auto max-w-3xl text-xl leading-relaxed text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              Choisissez la méthode qui vous convient le mieux pour nous
              contacter. Notre équipe est disponible pour répondre à toutes vos
              questions.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {contactMethods.map((method, index) => (
              <ContactMethodCard key={index} method={method} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="mb-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.span
                className="mb-6 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                Formulaire de Contact
              </motion.span>

              <motion.h2
                className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Envoyez-nous un Message
              </motion.h2>

              <motion.p
                className="mx-auto max-w-2xl text-xl leading-relaxed text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                Remplissez le formulaire ci-dessous et nous vous répondrons dans
                les plus brefs délais.
              </motion.p>
            </motion.div>

            <motion.div
              className="rounded-3xl bg-white p-8 shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              viewport={{ once: true }}
            >
              <form 
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  // Redirection vers l'email pour site statique
                  const formData = new FormData(e.target as HTMLFormElement);
                  const email = 'oia.riz@gmail.com';
                  const subject = String(formData.get('subject') || 'Contact depuis le site');
                  const message = `
Prénom: ${formData.get('firstName') || ''}
Nom: ${formData.get('lastName') || ''}
Email: ${formData.get('email') || ''}
Téléphone: ${formData.get('phone') || ''}

Message:
${formData.get('message') || ''}
                  `;
                  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
                }}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="firstName"
                      className="text-sm font-medium text-gray-700"
                    >
                      Prénom *
                    </Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      type="text"
                      placeholder="Votre prénom"
                      className="rounded-xl border-gray-200 bg-gray-50 px-4 py-3 transition-all duration-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="lastName"
                      className="text-sm font-medium text-gray-700"
                    >
                      Nom *
                    </Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      type="text"
                      placeholder="Votre nom"
                      className="rounded-xl border-gray-200 bg-gray-50 px-4 py-3 transition-all duration-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-gray-700"
                    >
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="votre@email.com"
                      className="rounded-xl border-gray-200 bg-gray-50 px-4 py-3 transition-all duration-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium text-gray-700"
                    >
                      Téléphone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+225 00 00 00 00"
                      className="rounded-xl border-gray-200 bg-gray-50 px-4 py-3 transition-all duration-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="subject"
                    className="text-sm font-medium text-gray-700"
                  >
                    Sujet *
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Sujet de votre message"
                    className="rounded-xl border-gray-200 bg-gray-50 px-4 py-3 transition-all duration-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-700"
                  >
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Votre message..."
                    rows={6}
                    className="rounded-xl border-gray-200 bg-gray-50 px-4 py-3 transition-all duration-300 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500"
                    required
                  />
                </div>

                <motion.div
                  className="flex justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    size="lg"
                    className="group relative overflow-hidden rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-6 font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/25"
                  >
                    <span className="flex items-center gap-3">
                      <span>Envoyer le message</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Send className="h-5 w-5" />
                      </motion.div>
                    </span>
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
