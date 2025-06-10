"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
  Users,
  Building,
} from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Building,
    title: "Siège Social",
    content: "Abidjan, Côte d'Ivoire",
    description: "Plateau - Zone administrative",
  },
  {
    icon: Phone,
    title: "Téléphone",
    content: "+225 27 20 XX XX XX",
    description: "Lundi - Vendredi : 8h - 17h",
  },
  {
    icon: Mail,
    title: "Email",
    content: "contact@oia-riz.ci",
    description: "Réponse sous 24h",
  },
  {
    icon: Globe,
    title: "Site Web",
    content: "www.oia-riz.ci",
    description: "Informations officielles",
  },
];

const OFFICE_HOURS = [
  { day: "Lundi - Vendredi", hours: "8h00 - 17h00" },
  { day: "Samedi", hours: "8h00 - 12h00" },
  { day: "Dimanche", hours: "Fermé" },
];

const REGIONAL_OFFICES = [
  {
    region: "Bouaké",
    address: "Centre de la Côte d'Ivoire",
    phone: "+225 31 XX XX XX",
  },
  {
    region: "Korhogo",
    address: "Nord de la Côte d'Ivoire",
    phone: "+225 36 XX XX XX",
  },
  {
    region: "San-Pédro",
    address: "Sud-Ouest de la Côte d'Ivoire",
    phone: "+225 34 XX XX XX",
  },
];

export function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Informations principales */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CONTACT_INFO.map((info, index) => {
          const IconComponent = info.icon;
          return (
            <Card key={index} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-green-100 p-3">
                    <IconComponent className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">
                      {info.title}
                    </h3>
                    <p className="text-lg font-medium text-green-600">
                      {info.content}
                    </p>
                    <p className="text-sm text-gray-500">{info.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Horaires d'ouverture */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-green-600" />
            Horaires d'ouverture
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {OFFICE_HOURS.map((schedule, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="font-medium text-gray-700">
                  {schedule.day}
                </span>
                <Badge
                  variant={schedule.hours === "Fermé" ? "secondary" : "outline"}
                  className={
                    schedule.hours === "Fermé"
                      ? "bg-gray-100 text-gray-600"
                      : "border-green-200 bg-green-50 text-green-700"
                  }
                >
                  {schedule.hours}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bureaux régionaux */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-green-600" />
            Bureaux Régionaux
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {REGIONAL_OFFICES.map((office, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-lg bg-gray-50 p-3"
              >
                <MapPin className="mt-0.5 h-5 w-5 text-green-600" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">
                    {office.region}
                  </h4>
                  <p className="text-sm text-gray-600">{office.address}</p>
                  <p className="text-sm font-medium text-green-600">
                    {office.phone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Note importante */}
      <Card className="border-0 bg-gradient-to-br from-green-50 to-orange-50 shadow-md">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-orange-100 p-2">
              <Mail className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-gray-900">
                Temps de réponse
              </h4>
              <p className="text-sm text-gray-600">
                Nous nous engageons à répondre à tous les messages dans un délai
                de 24 heures ouvrables. Pour les demandes urgentes, n'hésitez
                pas à nous appeler directement.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
