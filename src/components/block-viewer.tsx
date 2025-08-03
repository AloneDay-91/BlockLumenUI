"use client";

import { useState } from "react";
import { Block } from "@/registry/blocks";

interface BlockViewerProps {
  block: Block;
}

// Fonction pour rendre le composant dynamiquement à partir du code
function renderBlockComponent(code: string) {
  // Pour l'instant, on affiche juste un placeholder
  // Plus tard, on pourra implémenter un rendu dynamique avec eval() sécurisé
  return (
    <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
      <div className="text-gray-500 mb-4">
        <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <p className="text-gray-600">Aperçu du composant</p>
      <p className="text-sm text-gray-500 mt-2">Consultez l'onglet "Code" pour voir l'implémentation</p>
    </div>
  );
}

export function BlockViewer({ block }: BlockViewerProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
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

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50">
        <button
          onClick={() => setActiveTab("preview")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "preview"
              ? "bg-white text-gray-900 border-b-2 border-blue-500"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Aperçu
        </button>
        <button
          onClick={() => setActiveTab("code")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === "code"
              ? "bg-white text-gray-900 border-b-2 border-blue-500"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Code
        </button>
        {activeTab === "code" && (
          <button
            onClick={copyToClipboard}
            className="ml-auto px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            {copied ? "Copié !" : "Copier"}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === "preview" ? (
          <div className="p-4">
            {renderBlockComponent(block.code)}
          </div>
        ) : (
          <div className="p-4 bg-gray-900">
            <pre className="text-sm overflow-auto text-green-400">
              <code>{block.code}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Block Info */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <h3 className="font-semibold text-lg mb-2">{block.name}</h3>
        <p className="text-gray-600 mb-3">{block.description}</p>

        {block.tags && (
          <div className="flex flex-wrap gap-2">
            {block.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
