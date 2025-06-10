import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    console.log("📊 Web Vitals endpoint called");

    const body = await request.json();
    console.log("📊 Received body:", body);

    // Validation des données reçues
    const {
      name,
      value,
      rating,
      id,
      delta,
      navigationType,
      url,
      pathname,
      userAgent,
      timestamp,
      connectionType,
      deviceMemory,
      hardwareConcurrency,
    } = body;

    // Validation des champs requis
    if (!name || value === undefined) {
      console.error("❌ Missing required fields: name or value");
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields: name and value are required",
        },
        { status: 400 }
      );
    }

    // Log des métriques en développement
    if (process.env.NODE_ENV === "development") {
      console.log("📊 Web Vital Received:", {
        name,
        value,
        rating,
        pathname,
        timestamp,
      });
    }

    // En production, ici on pourrait :
    // 1. Sauvegarder en base de données
    // 2. Envoyer vers un service de monitoring (DataDog, New Relic, etc.)
    // 3. Déclencher des alertes si les métriques sont critiques

    // Exemple de structure pour sauvegarder en base
    const webVitalRecord = {
      metric_name: name,
      metric_value: value,
      metric_rating: rating || "unknown",
      metric_id: id || "unknown",
      delta: delta || 0,
      navigation_type: navigationType || "unknown",
      page_url: url || "unknown",
      page_pathname: pathname || "unknown",
      user_agent: userAgent || request.headers.get("user-agent") || "unknown",
      connection_type: connectionType || "unknown",
      device_memory: deviceMemory || 0,
      hardware_concurrency: hardwareConcurrency || 0,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
      created_at: new Date(),
    };

    console.log("📊 Processed Web Vital record:", webVitalRecord);

    // Alertes pour les métriques critiques
    if (rating === "poor") {
      console.warn(
        `⚠️ Poor Web Vital detected: ${name} = ${value} on ${pathname}`
      );

      // En production, on pourrait envoyer une alerte
      // await sendPerformanceAlert(webVitalRecord)
    }

    // Réponse de succès
    return NextResponse.json({
      success: true,
      message: "Web Vital recorded successfully",
      metric: { name, value, rating: rating || "unknown" },
    });
  } catch (error) {
    console.error("❌ Error processing Web Vital:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to process Web Vital metric",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Méthode GET pour obtenir des statistiques (optionnel)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const pathname = searchParams.get("pathname");
    const timeframe = searchParams.get("timeframe") || "24h";

    // Ici on pourrait retourner des statistiques depuis la base de données
    // const stats = await getWebVitalStats(pathname, timeframe)

    // Pour l'instant, retourner des données d'exemple
    const mockStats = {
      pathname: pathname || "all",
      timeframe,
      metrics: {
        LCP: { average: 2100, rating: "good", samples: 150 },
        FID: { average: 85, rating: "good", samples: 150 },
        CLS: { average: 0.08, rating: "good", samples: 150 },
        TTFB: { average: 650, rating: "good", samples: 150 },
        FCP: { average: 1600, rating: "good", samples: 150 },
      },
      last_updated: new Date().toISOString(),
    };

    return NextResponse.json(mockStats);
  } catch (error) {
    console.error("Error fetching Web Vital stats:", error);

    return NextResponse.json(
      { error: "Failed to fetch Web Vital statistics" },
      { status: 500 }
    );
  }
}
