"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  XCircle,
  Loader2,
  Database,
  Server,
  Settings,
} from "lucide-react";

interface TestResult {
  timestamp: string;
  connection: {
    success: boolean;
    message: string;
    projectInfo?: {
      projectId: string;
      dataset: string;
      apiVersion: string;
    };
  };
  contentStats?: {
    organizations: number;
    products: number;
    activeProducts: number;
    orgMembers: number;
    activeMembers: number;
    newsArticles: number;
    publishedArticles: number;
  };
  environment: {
    nodeEnv: string;
    hasProjectId: boolean;
    hasDataset: boolean;
    hasApiVersion: boolean;
  };
}

export function SanityTest() {
  const [isLoading, setIsLoading] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runTest = async () => {
    setIsLoading(true);
    setError(null);
    setTestResult(null);

    try {
      const response = await fetch("/api/test-sanity");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.details || data.error || "Erreur lors du test");
      }

      setTestResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Test de connexion Sanity.io
          </CardTitle>
          <CardDescription>
            Vérifiez que la configuration Sanity.io fonctionne correctement
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={runTest} disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Test en cours...
              </>
            ) : (
              <>
                <Server className="mr-2 h-4 w-4" />
                Tester la connexion
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <XCircle className="h-5 w-5" />
              Erreur
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-600">{error}</p>
          </CardContent>
        </Card>
      )}

      {testResult && (
        <div className="space-y-4">
          {/* Statut de connexion */}
          <Card
            className={
              testResult.connection.success
                ? "border-green-200 bg-green-50"
                : "border-red-200 bg-red-50"
            }
          >
            <CardHeader>
              <CardTitle
                className={`flex items-center gap-2 ${testResult.connection.success ? "text-green-700" : "text-red-700"}`}
              >
                {testResult.connection.success ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <XCircle className="h-5 w-5" />
                )}
                Connexion Sanity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p
                className={
                  testResult.connection.success
                    ? "text-green-600"
                    : "text-red-600"
                }
              >
                {testResult.connection.message}
              </p>

              {testResult.connection.projectInfo && (
                <div className="mt-4 space-y-2">
                  <h4 className="font-medium">Informations du projet :</h4>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
                    <Badge variant="outline">
                      ID: {testResult.connection.projectInfo.projectId}
                    </Badge>
                    <Badge variant="outline">
                      Dataset: {testResult.connection.projectInfo.dataset}
                    </Badge>
                    <Badge variant="outline">
                      API: {testResult.connection.projectInfo.apiVersion}
                    </Badge>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Statistiques du contenu */}
          {testResult.contentStats && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Statistiques du contenu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  <div className="text-center">
                    <div className="text-primary text-2xl font-bold">
                      {testResult.contentStats.organizations}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Organisations
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-primary text-2xl font-bold">
                      {testResult.contentStats.activeProducts}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Produits actifs
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-primary text-2xl font-bold">
                      {testResult.contentStats.activeMembers}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Membres actifs
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-primary text-2xl font-bold">
                      {testResult.contentStats.publishedArticles}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Articles publiés
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Configuration environnement */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configuration environnement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="flex items-center gap-2">
                  {testResult.environment.hasProjectId ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  <span className="text-sm">Project ID</span>
                </div>
                <div className="flex items-center gap-2">
                  {testResult.environment.hasDataset ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  <span className="text-sm">Dataset</span>
                </div>
                <div className="flex items-center gap-2">
                  {testResult.environment.hasApiVersion ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  <span className="text-sm">API Version</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      testResult.environment.nodeEnv === "development"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {testResult.environment.nodeEnv}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-muted-foreground text-xs">
            Test effectué le{" "}
            {new Date(testResult.timestamp).toLocaleString("fr-FR")}
          </div>
        </div>
      )}
    </div>
  );
}
