'use client'

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Code2, Copy } from "lucide-react";
import { Block } from "@/registry/blocks";

interface BlockPreviewProps {
  block: Block;
  children: React.ReactNode;
}

export function BlockPreview({ block, children }: BlockPreviewProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erreur lors de la copie:', err);
    }
  };

  // Fonction pour rendre le composant depuis le code
  const renderComponent = () => {
    try {
      // Pour la démo, on va créer un iframe avec le code HTML généré
      const htmlContent = `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Prévisualisation - ${block.name}</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <script>
            tailwind.config = {
              darkMode: 'class',
              theme: {
                extend: {
                  colors: {
                    border: 'hsl(var(--border))',
                    input: 'hsl(var(--input))',
                    ring: 'hsl(var(--ring))',
                    background: 'hsl(var(--background))',
                    foreground: 'hsl(var(--foreground))',
                    primary: {
                      DEFAULT: 'hsl(var(--primary))',
                      foreground: 'hsl(var(--primary-foreground))',
                    },
                    secondary: {
                      DEFAULT: 'hsl(var(--secondary))',
                      foreground: 'hsl(var(--secondary-foreground))',
                    },
                    muted: {
                      DEFAULT: 'hsl(var(--muted))',
                      foreground: 'hsl(var(--muted-foreground))',
                    },
                    accent: {
                      DEFAULT: 'hsl(var(--accent))',
                      foreground: 'hsl(var(--accent-foreground))',
                    },
                  }
                }
              }
            }
          </script>
          <style>
            :root {
              --background: 0 0% 100%;
              --foreground: 222.2 84% 4.9%;
              --card: 0 0% 100%;
              --card-foreground: 222.2 84% 4.9%;
              --popover: 0 0% 100%;
              --popover-foreground: 222.2 84% 4.9%;
              --primary: 222.2 47.4% 11.2%;
              --primary-foreground: 210 40% 98%;
              --secondary: 210 40% 96%;
              --secondary-foreground: 222.2 47.4% 11.2%;
              --muted: 210 40% 96%;
              --muted-foreground: 215.4 16.3% 46.9%;
              --accent: 210 40% 96%;
              --accent-foreground: 222.2 47.4% 11.2%;
              --destructive: 0 84.2% 60.2%;
              --destructive-foreground: 210 40% 98%;
              --border: 214.3 31.8% 91.4%;
              --input: 214.3 31.8% 91.4%;
              --ring: 222.2 84% 4.9%;
              --radius: 0.5rem;
            }
            body { 
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              margin: 0;
              padding: 20px;
              background: hsl(var(--background));
              color: hsl(var(--foreground));
            }
          </style>
        </head>
        <body>
          ${convertReactToHTML(block.code)}
        </body>
        </html>
      `;

      return (
        <iframe
          srcDoc={htmlContent}
          className="w-full h-96 border rounded-lg"
          title={`Prévisualisation de ${block.name}`}
        />
      );
    } catch (error) {
      return (
        <div className="w-full h-96 border rounded-lg flex items-center justify-center bg-muted">
          <div className="text-center">
            <Code2 className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-muted-foreground">Prévisualisation non disponible</p>
            <p className="text-sm text-muted-foreground">Consultez le code pour voir le composant</p>
          </div>
        </div>
      );
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-6xl w-[95vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Prévisualisation - {block.name}
          </DialogTitle>
          <DialogDescription>
            {block.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Tags */}
          {block.tags && (
            <div className="flex flex-wrap gap-1">
              {block.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Prévisualisation */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Prévisualisation</h3>
            {renderComponent()}
          </div>

          {/* Code */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">Code</h3>
              <Button
                size="sm"
                variant="outline"
                onClick={copyToClipboard}
                className="text-xs"
              >
                {copied ? (
                  <>Copié !</>
                ) : (
                  <>
                    <Copy className="h-3 w-3 mr-1" />
                    Copier
                  </>
                )}
              </Button>
            </div>
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
              <code>{block.code}</code>
            </pre>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Fonction helper pour convertir du code React basique en HTML
function convertReactToHTML(reactCode: string): string {
  // Cette fonction est une approximation basique pour la démo
  // Dans un vrai projet, vous utiliseriez un parser React plus sophistiqué
  return reactCode
    .replace(/className="/g, 'class="')
    .replace(/export function \w+\(\) \{[\s\S]*?return \(([\s\S]*?)\);[\s\S]*?\}/g, '$1')
    .replace(/\{[^}]*\}/g, '') // Supprimer les expressions JSX simples
    .trim();
}
