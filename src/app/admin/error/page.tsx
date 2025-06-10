import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AlertCircle, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Erreur d'authentification | OIA RIZ",
  description: "Erreur lors de la connexion",
  robots: "noindex, nofollow",
};

interface ErrorPageProps {
  searchParams: Promise<{
    error?: string;
  }>;
}

export default async function AuthErrorPage({ searchParams }: ErrorPageProps) {
  const params = await searchParams;
  const error = params.error;

  const getErrorMessage = (error?: string) => {
    switch (error) {
      case "CredentialsSignin":
        return "Email ou mot de passe incorrect";
      case "AccessDenied":
        return "Accès refusé. Vous n'avez pas les permissions nécessaires.";
      case "Configuration":
        return "Erreur de configuration du serveur";
      default:
        return "Une erreur inattendue s'est produite lors de la connexion";
    }
  };

  return (
    <div className="from-primary/5 to-secondary/5 flex min-h-screen items-center justify-center bg-gradient-to-br p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertCircle className="h-6 w-6 text-red-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-red-900">
            Erreur d&apos;authentification
          </CardTitle>
          <CardDescription className="text-red-700">
            {getErrorMessage(error)}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="text-center text-sm text-gray-600">
            <p>
              Si le problème persiste, veuillez contacter l&apos;administrateur
              système.
            </p>
          </div>

          <div className="flex flex-col space-y-2">
            <Button asChild>
              <Link href="/admin/login">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour à la connexion
              </Link>
            </Button>

            <Button variant="outline" asChild>
              <Link href="/">Retour à l&apos;accueil</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
