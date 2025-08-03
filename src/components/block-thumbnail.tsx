'use client'

import { Block } from "@/registry/blocks";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface BlockThumbnailProps {
  block: Block;
  className?: string;
}

export function BlockThumbnail({ block, className = "" }: BlockThumbnailProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fonction pour convertir du code React basique en HTML
  const convertReactToHTML = (reactCode: string): string => {
    return reactCode
      .replace(/className="/g, 'class="')
      .replace(/export function \w+\(\) \{[\s\S]*?return \(([\s\S]*?)\);[\s\S]*?\}/g, '$1')
      .replace(/\{[^}]*\}/g, '') // Supprimer les expressions JSX simples
      .trim();
  };

  // Détermine si on est en mode sombre
  const isDark = mounted && resolvedTheme === 'dark';

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="fr" class="${isDark ? 'dark' : ''}">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <script src="https://cdn.tailwindcss.com"></script>
      <script>
        tailwind.config = {
          darkMode: 'class',
          theme: {
            extend: {
              colors: {
                primary: '#3b82f6',
                secondary: '#f1f5f9',
                muted: '#f8fafc',
                border: '#e2e8f0',
              }
            }
          }
        }
      </script>
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          margin: 0;
          padding: 8px;
          background: ${isDark ? '#0f172a' : 'white'};
          color: ${isDark ? '#f1f5f9' : '#1e293b'};
          font-size: 12px;
          transform: scale(0.6);
          transform-origin: top left;
          width: 166.67%; /* Compense le scale(0.6) */
          height: 100vh; /* Prend toute la hauteur du viewport */
          min-height: 100vh;
        }
      </style>
    </head>
    <body>
      ${convertReactToHTML(block.code)}
    </body>
    </html>
  `;

  // Ne pas rendre l'iframe avant que le thème soit monté pour éviter le flash
  if (!mounted) {
    return (
      <div className={`w-full h-full overflow-hidden ${className}`}>
        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
          Chargement...
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full bg-muted rounded-lg border overflow-hidden ${className}`}>
      <iframe
        srcDoc={htmlContent}
        className="w-full h-64 border-0"
        title={`Aperçu de ${block.name}`}
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
}
