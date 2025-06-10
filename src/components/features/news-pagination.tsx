"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { NewsCategory } from "@/types/oia";

interface NewsPaginationProps {
  currentPage: number;
  totalPages: number;
  searchParams?: {
    category?: NewsCategory;
    search?: string;
  };
}

export function NewsPagination({
  currentPage,
  totalPages,
  searchParams = {},
}: NewsPaginationProps) {
  const router = useRouter();
  const urlSearchParams = useSearchParams();

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(urlSearchParams.toString());

    // Ajouter les paramètres de recherche existants
    if (searchParams.category) {
      params.set("category", searchParams.category);
    }
    if (searchParams.search) {
      params.set("search", searchParams.search);
    }

    // Définir la page
    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", page.toString());
    }

    return `/actualites?${params.toString()}`;
  };

  const navigateToPage = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      router.push(createPageUrl(page));
    }
  };

  // Générer les numéros de page à afficher
  const getPageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];
    const maxVisiblePages = 7;

    if (totalPages <= maxVisiblePages) {
      // Afficher toutes les pages si le total est petit
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Logique pour les ellipses
      if (currentPage <= 4) {
        // Début : 1, 2, 3, 4, 5, ..., last
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 3) {
        // Fin : 1, ..., last-4, last-3, last-2, last-1, last
        pages.push(1);
        pages.push("ellipsis");
        for (let i = totalPages - 4; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Milieu : 1, ..., current-1, current, current+1, ..., last
        pages.push(1);
        pages.push("ellipsis");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      className="flex items-center justify-center space-x-2"
      aria-label="Pagination des articles"
    >
      {/* Bouton Précédent */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => navigateToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-2"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Précédent</span>
      </Button>

      {/* Numéros de page */}
      <div className="flex items-center space-x-1">
        {pageNumbers.map((page, index) => {
          if (page === "ellipsis") {
            return (
              <div
                key={`ellipsis-${index}`}
                className="flex h-9 w-9 items-center justify-center"
              >
                <MoreHorizontal className="h-4 w-4 text-gray-400" />
              </div>
            );
          }

          const isCurrentPage = page === currentPage;

          return (
            <Button
              key={page}
              variant={isCurrentPage ? "default" : "outline"}
              size="sm"
              onClick={() => navigateToPage(page)}
              className={`h-9 w-9 p-0 ${
                isCurrentPage
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "hover:bg-green-50"
              }`}
              aria-current={isCurrentPage ? "page" : undefined}
            >
              {page}
            </Button>
          );
        })}
      </div>

      {/* Bouton Suivant */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => navigateToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-2"
      >
        <span className="hidden sm:inline">Suivant</span>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </nav>
  );
}
