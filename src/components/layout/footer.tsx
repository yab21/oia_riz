"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Éléments décoratifs animés */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 h-20 w-20 rounded-full bg-white/5 blur-xl"
      />
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, -3, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-10 bottom-20 h-32 w-32 rounded-full bg-white/3 blur-xl"
      />

      {/* Bordure supérieure colorée */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-green-500 via-emerald-600 to-teal-700" />

      <div className="relative container mx-auto px-4 py-24">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-3">
          {/* Logo et Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <motion.div className="group mb-8" whileHover={{ scale: 1.05 }}>
              <div className="group-hover:shadow-3xl mx-auto h-32 w-32 rounded-2xl bg-gradient-to-br from-white to-gray-100 p-6 shadow-2xl transition-all duration-300 lg:mx-0">
                <Image
                  src="/OIA_RIZ_LOGO.jpg"
                  alt="OIA Riz Logo"
                  width={120}
                  height={120}
                  className="h-full w-full object-contain"
                />
              </div>
            </motion.div>

            {/* Réseaux sociaux */}
            <div className="flex gap-4">
              <motion.div
                whileHover={{ scale: 1.1, y: -2 }}
                className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-lg transition-all duration-300 hover:from-blue-500 hover:to-blue-600"
              >
                <Facebook className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1, y: -2 }}
                className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-blue-500 shadow-lg transition-all duration-300 hover:from-blue-300 hover:to-blue-400"
              >
                <Twitter className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1, y: -2 }}
                className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 shadow-lg transition-all duration-300 hover:from-pink-400 hover:to-pink-500"
              >
                <Instagram className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1, y: -2 }}
                className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-blue-800 shadow-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-700"
              >
                <Linkedin className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
              </motion.div>
            </div>
          </motion.div>

          {/* Navigation rapide */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-8 text-2xl font-bold text-white">Navigation</h3>
            <div className="space-y-6">
              {[
                { href: "/", text: "Accueil" },
                { href: "/a-propos", text: "À propos" },
                { href: "/actualites", text: "Actualités" },
                { href: "/produits", text: "Nos produits" },
                { href: "/organisation", text: "Organisation" },
                { href: "/contact", text: "Contact" },
              ].map((link, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="group block transform text-lg text-gray-300 transition-all duration-300 hover:translate-x-2 hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-xl text-green-400 transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                      {link.text}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="mb-8 text-2xl font-bold text-white">
              Contactez-nous
            </h3>
            <div className="space-y-8">
              {/* Adresse */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group rounded-xl bg-white/5 p-6 transition-all duration-300 hover:bg-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/20">
                    <MapPin className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="mb-3 text-lg font-semibold text-white">
                      Adresse
                    </h4>
                    <p className="text-base leading-relaxed text-gray-300">
                      <strong>OIA-RIZ</strong>
                      <br />
                      Riviera Bonoumin
                      <br />
                      près de l&apos;Université Nord-Sud
                      <br />
                      Abidjan – Côte d&apos;Ivoire
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Téléphone */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group rounded-xl bg-white/5 p-6 transition-all duration-300 hover:bg-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/20">
                    <Phone className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-lg font-semibold text-white">
                      Téléphone
                    </h4>
                    <p className="text-base text-gray-300">
                      +225 05 74 145 456
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Email */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group rounded-xl bg-white/5 p-6 transition-all duration-300 hover:bg-white/10"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/20">
                    <Mail className="h-6 w-6 text-green-400" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-lg font-semibold text-white">
                      Email
                    </h4>
                    <p className="text-base text-gray-300">oia.riz@gmail.com</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Ligne de séparation */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="my-16 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <p className="text-base text-gray-400">
            © {currentYear} OIA-RIZ. Tous droits réservés. | Créée et designée
            par{" "}
            <Link
              href="https://www.africandigitconsulting.com/"
              className="text-green-400 transition-colors hover:text-green-300"
            >
              African Digit Consulting
            </Link>
            , le 30 juillet 2025.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
