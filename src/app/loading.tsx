import { PageLoadingIndicator } from "@/components/ui/loading-indicator";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <PageLoadingIndicator message="Chargement de la page..." />
    </div>
  );
}
