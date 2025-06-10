import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation des données d'erreur reçues
    const {
      type,
      message,
      filename,
      lineno,
      colno,
      stack,
      reason,
      userAgent,
      url,
      timestamp,
    } = body;

    // Log des erreurs en développement
    if (process.env.NODE_ENV === "development") {
      console.error("🚨 Client Error Received:", {
        type,
        message: message || reason,
        filename,
        line: lineno,
        url,
        timestamp,
      });
    }

    // Structure pour sauvegarder l'erreur
    const errorRecord = {
      error_type: type,
      error_message: message || reason?.toString(),
      error_filename: filename,
      error_line: lineno,
      error_column: colno,
      error_stack: stack,
      error_reason: reason,
      user_agent: userAgent,
      page_url: url,
      timestamp: new Date(timestamp),
      created_at: new Date(),
      severity: determineSeverity(type, message || reason),
    };

    // En production, ici on pourrait :
    // 1. Sauvegarder en base de données
    // 2. Envoyer vers un service de monitoring (Sentry, LogRocket, etc.)
    // 3. Déclencher des alertes pour les erreurs critiques
    // 4. Grouper les erreurs similaires

    // Alertes pour les erreurs critiques
    const severity = determineSeverity(type, message || reason);
    if (severity === "critical") {
      console.error(
        `🚨 Critical Error detected: ${type} - ${message || reason}`
      );

      // En production, envoyer une alerte immédiate
      // await sendCriticalErrorAlert(errorRecord)
    }

    // Réponse de succès
    return NextResponse.json({
      success: true,
      message: "Error recorded successfully",
      error_id: generateErrorId(errorRecord),
      severity,
    });
  } catch (error) {
    console.error("Error processing client error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to process error report",
      },
      { status: 500 }
    );
  }
}

// Fonction pour déterminer la sévérité de l'erreur
function determineSeverity(
  type: string,
  message: string
): "low" | "medium" | "high" | "critical" {
  const messageStr = message?.toLowerCase() || "";

  // Erreurs critiques
  if (
    type === "unhandledRejection" ||
    messageStr.includes("chunk") ||
    messageStr.includes("network") ||
    messageStr.includes("script error") ||
    messageStr.includes("loading")
  ) {
    return "critical";
  }

  // Erreurs importantes
  if (
    type === "javascript" ||
    messageStr.includes("reference") ||
    messageStr.includes("type") ||
    messageStr.includes("syntax")
  ) {
    return "high";
  }

  // Erreurs moyennes
  if (messageStr.includes("warning") || messageStr.includes("deprecated")) {
    return "medium";
  }

  return "low";
}

// Fonction pour générer un ID unique pour l'erreur
function generateErrorId(errorRecord: any): string {
  const hash = Buffer.from(
    `${errorRecord.error_type}-${errorRecord.error_message}-${errorRecord.error_filename}-${errorRecord.error_line}`
  )
    .toString("base64")
    .slice(0, 8);

  return `err_${Date.now()}_${hash}`;
}

// Méthode GET pour obtenir des statistiques d'erreurs (optionnel)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "24h";
    const severity = searchParams.get("severity");

    // Ici on pourrait retourner des statistiques depuis la base de données
    // const stats = await getErrorStats(timeframe, severity)

    // Pour l'instant, retourner des données d'exemple
    const mockStats = {
      timeframe,
      total_errors: 23,
      by_severity: {
        critical: 2,
        high: 5,
        medium: 8,
        low: 8,
      },
      by_type: {
        javascript: 15,
        unhandledRejection: 4,
        resourceError: 3,
        networkError: 1,
      },
      top_errors: [
        {
          id: "err_1234567890_abc123",
          message: "Cannot read property of undefined",
          count: 8,
          last_seen: new Date().toISOString(),
        },
        {
          id: "err_1234567891_def456",
          message: "Network request failed",
          count: 4,
          last_seen: new Date().toISOString(),
        },
      ],
      last_updated: new Date().toISOString(),
    };

    return NextResponse.json(mockStats);
  } catch (error) {
    console.error("Error fetching error stats:", error);

    return NextResponse.json(
      { error: "Failed to fetch error statistics" },
      { status: 500 }
    );
  }
}
