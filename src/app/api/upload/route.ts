import { NextRequest, NextResponse } from "next/server";
import { createClient } from "next-sanity";
import { validateFile } from "@/lib/validations/contact";

// Configuration du client Sanity avec token d'écriture
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_READ_TOKEN, // Token avec droits d'écriture
});

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "Aucun fichier fourni" },
        { status: 400 }
      );
    }

    // Validation du fichier
    const validation = validateFile(file);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: "Fichier invalide", details: validation.errors },
        { status: 400 }
      );
    }

    // Convertir le fichier en buffer
    const buffer = await file.arrayBuffer();
    const nodeBuffer = Buffer.from(buffer);

    // Upload vers Sanity Assets
    const asset = await client.assets.upload("file", nodeBuffer, {
      filename: file.name,
      contentType: file.type,
    });

    // Retourner les informations du fichier uploadé
    return NextResponse.json({
      success: true,
      asset: {
        _id: asset._id,
        url: asset.url,
        originalFilename: asset.originalFilename,
        size: asset.size,
        mimeType: asset.mimeType,
      },
    });
  } catch (error) {
    console.error("Erreur lors de l'upload:", error);
    return NextResponse.json(
      { error: "Erreur lors de l'upload du fichier" },
      { status: 500 }
    );
  }
}
