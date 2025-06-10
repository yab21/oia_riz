"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, X, Filter, Calendar } from "lucide-react";
import { NewsCategory } from "@/types/oia";

interface NewsFiltersProps {
  selectedCategory?: NewsCategory;
  searchQuery?: string;
  selectedTags?: string[];
}

const NEWS_CATEGORIES: {
  value: NewsCategory;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    value: "actualites",
    label: "Actualités",
    description: "Dernières nouvelles de l'organisation",
    icon: "📰",
  },
  {
    value: "evenements",
    label: "Événements",
    description: "Événements et manifestations",
    icon: "📅",
  },
  {
    value: "partenariats",
    label: "Partenariats",
    description: "Collaborations et alliances",
    icon: "🤝",
  },
  {
    value: "innovations",
    label: "Innovations",
    description: "Nouvelles technologies et méthodes",
    icon: "💡",
  },
  {
    value: "communaute",
    label: "Communauté",
    description: "Vie de la communauté agricole",
    icon: "👥",
  },
];

const POPULAR_TAGS = [
  "agriculture",
  "riz",
  "producteurs",
  "qualité",
  "certification",
  "export",
  "formation",
  "développement",
  "innovation",
  "partenariat",
];

export function NewsFilters({
  selectedCategory,
  searchQuery,
  selectedTags = [],
}: NewsFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchQuery || "");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Update search input when URL changes
  useEffect(() => {
    setSearch(searchQuery || "");
  }, [searchQuery]);

  const handleCategoryFilter = (category: NewsCategory | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (category) {
      params.set("category", category);
    } else {
      params.delete("category");
    }

    // Reset to first page when filtering
    params.delete("page");

    router.push(`/actualites?${params.toString()}`);
  };

  const handleTagFilter = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentTags = params.get("tags")?.split(",").filter(Boolean) || [];

    if (currentTags.includes(tag)) {
      // Remove tag
      const newTags = currentTags.filter(t => t !== tag);
      if (newTags.length > 0) {
        params.set("tags", newTags.join(","));
      } else {
        params.delete("tags");
      }
    } else {
      // Add tag
      const newTags = [...currentTags, tag];
      params.set("tags", newTags.join(","));
    }

    // Reset to first page when filtering
    params.delete("page");

    router.push(`/actualites?${params.toString()}`);
  };

  const handleSearch = (searchTerm: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (searchTerm.trim()) {
      params.set("search", searchTerm.trim());
    } else {
      params.delete("search");
    }

    // Reset to first page when searching
    params.delete("page");

    router.push(`/actualites?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(search);
  };

  const clearFilters = () => {
    setSearch("");
    router.push("/actualites");
  };

  const hasActiveFilters =
    selectedCategory || searchQuery || selectedTags.length > 0;

  return (
    <div className="space-y-6">
      {/* Search */}
      <Card className="border-0 shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="h-5 w-5 text-green-600" />
            Rechercher
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearchSubmit} className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Rechercher dans les actualités..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className={`pl-10 transition-all duration-200 ${
                  isSearchFocused
                    ? "border-green-500 ring-2 ring-green-500"
                    : ""
                }`}
              />
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    handleSearch("");
                  }}
                  className="absolute top-1/2 right-3 -translate-y-1/2 transform text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={!search.trim()}
            >
              Rechercher
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Categories Filter */}
      <Card className="border-0 shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Filter className="h-5 w-5 text-green-600" />
            Catégories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* All Articles Option */}
            <button
              onClick={() => handleCategoryFilter(null)}
              className={`w-full rounded-lg border p-3 text-left transition-all duration-200 ${
                !selectedCategory
                  ? "border-green-500 bg-green-50 text-green-700"
                  : "border-gray-200 hover:border-green-300 hover:bg-green-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">📰</span>
                <div>
                  <div className="font-medium">Toutes les actualités</div>
                  <div className="mt-1 text-sm text-gray-500">
                    Voir tous les articles
                  </div>
                </div>
              </div>
            </button>

            {/* Category Options */}
            {NEWS_CATEGORIES.map(category => (
              <button
                key={category.value}
                onClick={() => handleCategoryFilter(category.value)}
                className={`w-full rounded-lg border p-3 text-left transition-all duration-200 ${
                  selectedCategory === category.value
                    ? "border-green-500 bg-green-50 text-green-700"
                    : "border-gray-200 hover:border-green-300 hover:bg-green-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{category.icon}</span>
                  <div>
                    <div className="font-medium">{category.label}</div>
                    <div className="mt-1 text-sm text-gray-500">
                      {category.description}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Popular Tags */}
      <Card className="border-0 shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Tags populaires</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {POPULAR_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => handleTagFilter(tag)}
                className={`transition-all duration-200 ${
                  selectedTags.includes(tag)
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Badge variant="secondary" className="cursor-pointer">
                  {tag}
                  {selectedTags.includes(tag) && <X className="ml-1 h-3 w-3" />}
                </Badge>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Filters */}
      {hasActiveFilters && (
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Filtres actifs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {selectedCategory && (
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-700 hover:bg-green-200"
                  >
                    {
                      NEWS_CATEGORIES.find(
                        cat => cat.value === selectedCategory
                      )?.label
                    }
                    <button
                      onClick={() => handleCategoryFilter(null)}
                      className="ml-2 hover:text-green-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {searchQuery && (
                  <Badge
                    variant="secondary"
                    className="bg-blue-100 text-blue-700 hover:bg-blue-200"
                  >
                    &quot;{searchQuery}&quot;
                    <button
                      onClick={() => {
                        setSearch("");
                        handleSearch("");
                      }}
                      className="ml-2 hover:text-blue-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {selectedTags.map(tag => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-purple-100 text-purple-700 hover:bg-purple-200"
                  >
                    {tag}
                    <button
                      onClick={() => handleTagFilter(tag)}
                      className="ml-2 hover:text-purple-900"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="w-full"
              >
                <X className="mr-2 h-4 w-4" />
                Effacer tous les filtres
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      <Card className="border-0 bg-gradient-to-br from-green-50 to-orange-50 shadow-md">
        <CardContent className="p-6">
          <div className="text-center">
            <div className="mb-1 text-2xl font-bold text-green-600">5</div>
            <div className="text-sm text-gray-600">Catégories disponibles</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
