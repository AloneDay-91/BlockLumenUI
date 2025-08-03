'use client'

import Link from "next/link";
import { getAllCategories, getAllBlocks, searchBlocks } from "@/lib/blocks";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Search, Layout, Code2, Copy, Zap, Eye, Grid3X3, List, LayoutGrid, Filter, SortAsc } from "lucide-react";
import { useState, useMemo } from "react";
import { BlockPreview } from "@/components/block-preview";
import { BlockThumbnail } from "@/components/block-thumbnail";
import { ViewModeToggle } from "@/components/view-mode-toggle";

const ITEMS_PER_PAGE = {
  grid: 12,
  list: 6,
  compact: 20
};

export default function BlocksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "compact">("grid");
  const [sortBy, setSortBy] = useState<"name" | "category" | "recent">("name");
  const [filterByTags, setFilterByTags] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = getAllCategories();
  const allBlocks = getAllBlocks();

  // Obtenir tous les tags uniques
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    allBlocks.forEach(block => {
      block.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [allBlocks]);

  const filteredAndSortedBlocks = useMemo(() => {
    let blocks = allBlocks;

    // Filtrage par recherche
    if (searchQuery) {
      blocks = searchBlocks(searchQuery);
    }

    // Filtrage par catégorie
    if (activeCategory !== "all") {
      blocks = blocks.filter(block => block.category === activeCategory);
    }

    // Filtrage par tags
    if (filterByTags !== "all") {
      blocks = blocks.filter(block => block.tags?.includes(filterByTags));
    }

    // Tri
    blocks = [...blocks].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "category":
          return a.category.localeCompare(b.category);
        case "recent":
          return b.name.localeCompare(a.name); // Simulé pour la démo
        default:
          return 0;
      }
    });

    return blocks;
  }, [searchQuery, activeCategory, filterByTags, sortBy, allBlocks]);

  // Pagination
  const itemsPerPage = ITEMS_PER_PAGE[viewMode];
  const totalPages = Math.ceil(filteredAndSortedBlocks.length / itemsPerPage);
  const paginatedBlocks = filteredAndSortedBlocks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Reset page when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory, filterByTags, sortBy, viewMode]);

  return (
    <div className="min-h-screen py-8 px-4 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Bibliothèque de blocs</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez notre collection complète de blocs UI modernes et réutilisables.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <Code2 className="h-4 w-4 text-primary mr-2" />
                <div className="text-xl font-bold text-primary">{filteredAndSortedBlocks.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Blocs trouvés</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <Layout className="h-4 w-4 text-primary mr-2" />
                <div className="text-xl font-bold text-primary">{categories.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Catégories</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <Zap className="h-4 w-4 text-primary mr-2" />
                <div className="text-xl font-bold text-primary">{allTags.length}</div>
              </div>
              <div className="text-sm text-muted-foreground">Tags</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="flex items-center justify-center mb-2">
                <Copy className="h-4 w-4 text-primary mr-2" />
                <div className="text-xl font-bold text-primary">100%</div>
              </div>
              <div className="text-sm text-muted-foreground">Gratuit</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Controls */}
        <div className="mb-8 flex flex-row items-center justify-between">
          {/* Search Bar */}
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Rechercher des blocs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap items-center justify-end gap-4 w-full">
            {/* Category Filter */}
            <Select value={activeCategory} onValueChange={setActiveCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les catégories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.slug} value={category.slug}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Tags Filter */}
            <Select value={filterByTags} onValueChange={setFilterByTags}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Tags" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les tags</SelectItem>
                {allTags.map((tag) => (
                  <SelectItem key={tag} value={tag}>
                    {tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={(value: "name" | "category" | "recent") => setSortBy(value)}>
              <SelectTrigger className="w-40">
                <SortAsc className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Trier par" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Nom A-Z</SelectItem>
                <SelectItem value="category">Catégorie</SelectItem>
                <SelectItem value="recent">Plus récents</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <ViewModeToggle viewMode={viewMode} onViewModeChange={setViewMode} />
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {filteredAndSortedBlocks.length > 0 ? (
              <>
                Affichage de {((currentPage - 1) * itemsPerPage) + 1} à {Math.min(currentPage * itemsPerPage, filteredAndSortedBlocks.length)} sur {filteredAndSortedBlocks.length} bloc{filteredAndSortedBlocks.length > 1 ? 's' : ''}
                {searchQuery && ` pour "${searchQuery}"`}
              </>
            ) : (
              "Aucun bloc trouvé"
            )}
          </p>
          {totalPages > 1 && (
            <p className="text-sm text-muted-foreground">
              Page {currentPage} sur {totalPages}
            </p>
          )}
        </div>

        {/* Blocks Grid */}
        <BlocksGrid blocks={paginatedBlocks} viewMode={viewMode} />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <PaginationItem key={pageNum}>
                      <PaginationLink
                        onClick={() => setCurrentPage(pageNum)}
                        isActive={currentPage === pageNum}
                        className="cursor-pointer"
                      >
                        {pageNum}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}

                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>
    </div>
  );
}

function BlocksGrid({ blocks, viewMode }: { blocks: any[]; viewMode: "grid" | "list" | "compact" }) {
  if (blocks.length === 0) {
    return (
      <div className="text-center py-12">
        <Code2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground mb-2">Aucun bloc trouvé</p>
        <p className="text-sm text-muted-foreground">
          Essayez de modifier votre recherche ou parcourez une autre catégorie.
        </p>
      </div>
    );
  }

  // Configuration des grilles selon le mode d'affichage
  const gridClasses = {
    grid: "md:grid-cols-2 lg:grid-cols-3",
    list: "grid-cols-1",
    compact: "md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
  };

  return (
    <div className={`grid ${gridClasses[viewMode]} gap-4`}>
      {blocks.map((block) => {
        if (viewMode === "list") {
          return (
            <Link
              key={block.slug}
              href={`/blocks/${block.category}/${block.slug}`}
              className="group block"
            >
              <Card className="hover:shadow-lg transition-all duration-200 overflow-hidden h-64 relative">
                {/* Prévisualisation pleine carte */}
                <BlockThumbnail block={block} className="h-full w-full absolute inset-0" />

                {/* Badge au survol */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                  <Badge variant="default" className="text-xs font-medium shadow-lg">
                    {block.name}
                  </Badge>
                </div>

                {/* Badge catégorie en bas à droite */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                  <Badge variant="secondary" className="text-xs">
                    {block.category}
                  </Badge>
                </div>

                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </Card>
            </Link>
          );
        }

        if (viewMode === "compact") {
          return (
            <Card key={block.slug} className="group hover:shadow-lg transition-all duration-200">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-1">
                  <CardTitle className="group-hover:text-primary transition-colors text-base">
                    {block.name}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {block.category}
                  </Badge>
                </div>
                <CardDescription className="text-xs line-clamp-2">{block.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                {block.tags && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {block.tags.slice(0, 2).map((tag: string) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {block.tags.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{block.tags.length - 2}
                      </Badge>
                    )}
                  </div>
                )}
                <div className="flex gap-1">
                  <BlockPreview block={block}>
                    <Button size="sm" variant="outline" className="flex-1 text-xs">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </BlockPreview>
                  <Button asChild size="sm" variant="secondary" className="flex-1 text-xs">
                    <Link href={`/blocks/${block.category}/${block.slug}`}>
                      <Code2 className="h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        }

        // Mode grille (par défaut)
        return (
          <Card key={block.slug} className="group hover:shadow-lg transition-all duration-200 hover:scale-105">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="group-hover:text-primary transition-colors text-lg">
                  {block.name}
                </CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {block.category}
                </Badge>
              </div>
              <CardDescription className="text-sm">{block.description}</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              {block.tags && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {block.tags.slice(0, 3).map((tag: string) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {block.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{block.tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}
              <div className="flex gap-2">
                <BlockPreview block={block}>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    Aperçu
                  </Button>
                </BlockPreview>
                <Button asChild size="sm" variant="secondary" className="flex-1">
                  <Link href={`/blocks/${block.category}/${block.slug}`}>
                    <Code2 className="h-4 w-4 mr-2" />
                    Code
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
