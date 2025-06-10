"use client";

import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { Card } from "@/components/ui/card";

interface GoogleMapProps {
  className?: string;
}

// Coordonnées d'Abidjan, Côte d'Ivoire (à ajuster selon la localisation exacte d'OIA RIZ)
const OIA_RIZ_LOCATION = {
  lat: 5.3364,
  lng: -4.0267,
};

export function GoogleMap({ className }: GoogleMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <Card className={`p-6 ${className}`}>
        <div className="text-muted-foreground text-center">
          <p>Carte non disponible</p>
          <p className="text-sm">Clé API Google Maps manquante</p>
        </div>
      </Card>
    );
  }

  return (
    <div className={`overflow-hidden rounded-lg ${className}`}>
      <APIProvider apiKey={apiKey}>
        <Map
          defaultCenter={OIA_RIZ_LOCATION}
          defaultZoom={15}
          mapId="oia-riz-map"
          gestureHandling="cooperative"
          disableDefaultUI={false}
          style={{ width: "100%", height: "400px" }}
          mapTypeControl={true}
          streetViewControl={true}
          fullscreenControl={true}
          zoomControl={true}
        >
          <AdvancedMarker
            position={OIA_RIZ_LOCATION}
            title="OIA RIZ - Riz 100% ivoirien"
          />
        </Map>
      </APIProvider>
    </div>
  );
}
