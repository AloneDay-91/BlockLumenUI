'use client'

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { ArrowLeft, Copy, Eye, Code2, Share, Smartphone, Tablet, Monitor } from "lucide-react";
import { Block, BlockCategory } from "@/registry/blocks";
import { BlockThumbnail } from "@/components/block-thumbnail";

interface BlockPageClientProps {
  block: Block;
  category: BlockCategory;
}

type ViewportMode = "mobile" | "tablet" | "desktop" | "resizable";

export function BlockPageClient({ block, category }: BlockPageClientProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [viewportMode, setViewportMode] = useState<ViewportMode>("desktop");

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erreur lors de la copie:', err);
    }
  };

  const shareBlock = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${block.name} - Block Lumen UI`,
          text: block.description,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Erreur lors du partage:', err);
      }
    } else {
      // Fallback: copier l'URL
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const getViewportClasses = () => {
    switch (viewportMode) {
      case "mobile":
        return "max-w-sm mx-auto";
      case "tablet":
        return "max-w-2xl mx-auto";
      case "desktop":
        return "w-full";
      case "resizable":
        return "w-full";
      default:
        return "w-full";
    }
  };

  const getCurrentWidth = () => {
    switch (viewportMode) {
      case "mobile":
        return "375px";
      case "tablet":
        return "768px";
      case "desktop":
        return "100%";
      case "resizable":
        return "Redimensionnable";
      default:
        return "100%";
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 pt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground transition-colors">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/blocks" className="hover:text-foreground transition-colors">Blocs</Link>
            <span className="mx-2">/</span>
            <Link href={`/blocks/${category.slug}`} className="hover:text-foreground transition-colors">
              {category.name}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{block.name}</span>
          </nav>

          {/* Back Button */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/blocks/${category.slug}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour à {category.name}
              </Link>
            </Button>
          </div>

          {/* Title and Info */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-4xl font-bold">{block.name}</h1>
                <Badge variant="secondary">{category.name}</Badge>
              </div>
              <p className="text-xl text-muted-foreground mb-4">{block.description}</p>

              {/* Tags */}
              {block.tags && block.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {block.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={copyToClipboard} className="flex-1">
                {copied ? (
                  <>Code copié !</>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copier le code
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={shareBlock}>
                <Share className="h-4 w-4 mr-2" />
                Partager
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <Card className="overflow-hidden p-0">
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "preview" | "code")}>
              <div className="bg-muted/30 border-b">
                <div className="flex items-center justify-between p-4">
                  <TabsList>
                    <TabsTrigger value="preview" className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      Aperçu
                    </TabsTrigger>
                    <TabsTrigger value="code" className="flex items-center gap-2">
                      <Code2 className="h-4 w-4" />
                      Code
                    </TabsTrigger>
                  </TabsList>

                  <div className="flex items-center gap-2">
                    {/* Contrôles viewport en mode Preview */}
                    {activeTab === "preview" && (
                      <>
                        <div className="flex items-center gap-1 bg-background rounded-lg p-1 border">
                          <Button
                            size="sm"
                            variant={viewportMode === "mobile" ? "default" : "ghost"}
                            onClick={() => setViewportMode("mobile")}
                            className="h-8 px-2"
                            title="Vue mobile (375px)"
                          >
                            <Smartphone className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={viewportMode === "tablet" ? "default" : "ghost"}
                            onClick={() => setViewportMode("tablet")}
                            className="h-8 px-2"
                            title="Vue tablette (768px)"
                          >
                            <Tablet className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={viewportMode === "desktop" ? "default" : "ghost"}
                            onClick={() => setViewportMode("desktop")}
                            className="h-8 px-2"
                            title="Vue ordinateur (pleine largeur)"
                          >
                            <Monitor className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant={viewportMode === "resizable" ? "default" : "ghost"}
                            onClick={() => setViewportMode("resizable")}
                            className="h-8 px-2"
                            title="Mode redimensionnable"
                          >
                            ↔
                          </Button>
                        </div>
                        {/* Viewport Size Indicator */}
                        <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                          {getCurrentWidth()}
                        </div>
                      </>
                    )}

                    {/* Bouton copier en mode Code */}
                    {activeTab === "code" && (
                      <Button size="sm" variant="outline" onClick={copyToClipboard}>
                        {copied ? (
                          <>Copié !</>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 mr-2" />
                            Copier
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              <TabsContent value="preview" className="p-0">
                <div>
                  {viewportMode === "resizable" ? (
                    <ResizablePanelGroup direction="horizontal" className="h-full">
                      <ResizablePanel defaultSize={2} minSize={2} className="bg-muted/20" />
                      <ResizableHandle withHandle />
                      <ResizablePanel defaultSize={60} minSize={30}>
                        <div className="h-full p-8">
                          <BlockThumbnail block={block} className="w-full h-full" />
                        </div>
                      </ResizablePanel>
                      <ResizableHandle withHandle />
                      <ResizablePanel defaultSize={2} minSize={2} className="bg-muted/20" />
                    </ResizablePanelGroup>
                  ) : (
                    <div className="h-full p-8">
                      <div className={`h-full ${getViewportClasses()}`}>
                        <BlockThumbnail block={block} className="w-full h-full" />
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="code" className="p-0">
                <div className="relative">
                  <pre className="bg-muted/50 p-6 text-sm overflow-x-auto">
                    <code className="language-tsx">{block.code}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Bottom Section */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Related Blocks */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Blocs similaires</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <Link
                      href={`/blocks/${category.slug}`}
                      className="hover:text-primary transition-colors"
                  >
                    Voir tous les blocs {category.name} →
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Usage Instructions Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Comment utiliser ce bloc</CardTitle>
                <CardDescription>
                  Instructions pour intégrer ce composant dans votre projet
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">1. Copiez le code</h4>
                  <p className="text-sm text-muted-foreground">
                    Utilisez le bouton "Copier le code" ci-dessus pour copier le composant dans votre presse-papiers.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">2. Collez dans votre projet</h4>
                  <p className="text-sm text-muted-foreground">
                    Créez un nouveau fichier dans votre projet et collez le code copié.
                  </p>
                </div>

                {block.dependencies && block.dependencies.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">3. Installez les dépendances</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Ce composant nécessite les dépendances suivantes :
                    </p>
                    <pre className="bg-muted p-3 rounded text-sm overflow-x-auto">
                      <code>npm install {block.dependencies.join(' ')}</code>
                    </pre>
                  </div>
                )}

                <div>
                  <h4 className="font-medium mb-2">4. Personnalisez</h4>
                  <p className="text-sm text-muted-foreground">
                    Modifiez les styles et le contenu selon vos besoins.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
