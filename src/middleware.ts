import { NextRequest, NextResponse } from "next/server";

// Map pour stocker les tentatives par IP
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

// Configuration du rate limiting
const RATE_LIMIT_CONFIG = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // Maximum 5 soumissions par fenêtre
  contactFormPath: "/api/contact", // Path de l'API de contact (à créer)
};

function getRealIP(request: NextRequest): string {
  // Essayer d'obtenir la vraie IP depuis les headers
  const forwarded = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  if (realIP) {
    return realIP;
  }

  // Fallback sur l'IP de la requête
  return request.ip || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const userLimit = rateLimitMap.get(ip);

  if (!userLimit) {
    // Premier accès pour cette IP
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return false;
  }

  // Vérifier si la fenêtre de temps a expiré
  if (now - userLimit.lastReset > RATE_LIMIT_CONFIG.windowMs) {
    // Réinitialiser le compteur
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return false;
  }

  // Incrémenter le compteur
  userLimit.count++;

  // Vérifier si la limite est dépassée
  return userLimit.count > RATE_LIMIT_CONFIG.maxRequests;
}

export function middleware(request: NextRequest) {
  // Appliquer le rate limiting seulement aux routes de contact
  if (request.nextUrl.pathname.startsWith(RATE_LIMIT_CONFIG.contactFormPath)) {
    const ip = getRealIP(request);

    if (isRateLimited(ip)) {
      return new NextResponse(
        JSON.stringify({
          error: "Trop de tentatives. Veuillez réessayer dans 15 minutes.",
          code: "RATE_LIMITED",
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Retry-After": "900", // 15 minutes en secondes
          },
        }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Appliquer le middleware aux routes API de contact
    "/api/contact/:path*",
    // Exclure les fichiers statiques et les routes Next.js internes
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
