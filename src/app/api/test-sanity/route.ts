import { NextResponse } from "next/server";
import { testSanityConnection, getContentStats } from "@/sanity/lib/client";

export async function GET() {
  try {
    // Tester la connexion
    const connectionTest = await testSanityConnection();

    // Récupérer les statistiques si la connexion fonctionne
    let contentStats = null;
    if (connectionTest.success) {
      const statsResult = await getContentStats();
      contentStats = statsResult.success ? statsResult.stats : null;
    }

    return NextResponse.json({
      timestamp: new Date().toISOString(),
      connection: connectionTest,
      contentStats,
      environment: {
        nodeEnv: process.env.NODE_ENV,
        hasProjectId: !!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        hasDataset: !!process.env.NEXT_PUBLIC_SANITY_DATASET,
        hasApiVersion: !!process.env.NEXT_PUBLIC_SANITY_API_VERSION,
      },
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Erreur dans l'API de test Sanity:", error);

    return NextResponse.json(
      {
        timestamp: new Date().toISOString(),
        error: "Erreur lors du test de connexion Sanity",
        details: error instanceof Error ? error.message : "Erreur inconnue",
      },
      { status: 500 }
    );
  }
}
