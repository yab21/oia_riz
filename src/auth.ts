import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import type { NextAuthConfig } from "next-auth";

// Configuration NextAuth.js pour OIA RIZ
export const config = {
  providers: [
    Credentials({
      id: "admin-credentials",
      name: "Admin OIA RIZ",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "admin@oia-riz.ci",
        },
        password: {
          label: "Mot de passe",
          type: "password",
        },
      },
      async authorize(credentials) {
        // Validation des credentials
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Pour l'instant, utilisation d'un admin hardcodé
        // TODO: Remplacer par une vérification en base de données
        const adminEmail = process.env.ADMIN_EMAIL || "admin@oia-riz.ci";
        const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

        if (
          credentials.email === adminEmail &&
          credentials.password === adminPassword
        ) {
          return {
            id: "admin-001",
            name: "Administrateur OIA RIZ",
            email: adminEmail,
            role: "admin",
            image: "/admin-avatar.png",
          };
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: "/admin/login",
    error: "/admin/error",
  },
  callbacks: {
    async jwt({ token, user }) {
      // Ajouter le rôle au token JWT
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      // Ajouter le rôle à la session
      if (token) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  session: {
    strategy: "jwt" as const,
    maxAge: 24 * 60 * 60, // 24 heures
  },
  secret: process.env.AUTH_SECRET,
  trustHost: true,
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(config);
