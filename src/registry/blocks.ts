export interface Block {
  name: string;
  slug: string;
  category: string;
  description: string;
  code: string;
  dependencies?: string[];
  tags?: string[];
  preview?: string;
}

export interface BlockCategory {
  name: string;
  slug: string;
  description: string;
}

export const blockRegistry: Block[] = [
  {
    name: "Hero Simple",
    slug: "hero-simple",
    category: "hero",
    description: "Un bloc hero simple avec titre, sous-titre et bouton d'action",
    code: `export function HeroSimple() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Créez des interfaces{" "}
          <span className="text-blue-600">magnifiques</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Des composants modernes et réutilisables pour vos projets web.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Commencer
          </button>
          <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
            Documentation
          </button>
        </div>
      </div>
    </section>
  );
}`,
    dependencies: [],
    tags: ["hero", "landing", "simple"],
  },
  {
    name: "Navigation Simple",
    slug: "navigation-simple",
    category: "navigation",
    description: "Une barre de navigation simple avec logo et liens",
    code: `export function NavigationSimple() {
  return (
    <nav className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold">LumenUI</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-900 hover:text-blue-600 transition-colors">Accueil</a>
            <a href="#" className="text-gray-900 hover:text-blue-600 transition-colors">Blocs</a>
            <a href="#" className="text-gray-900 hover:text-blue-600 transition-colors">Documentation</a>
            <a href="#" className="text-gray-900 hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
}`,
    dependencies: [],
    tags: ["navigation", "header", "simple"],
  }
];

export const categories: BlockCategory[] = [
  {
    name: "Hero",
    slug: "hero",
    description: "Sections d'en-tête et de présentation",
  },
  {
    name: "Navigation",
    slug: "navigation",
    description: "Barres de navigation et menus",
  },
  {
    name: "Pricing",
    slug: "pricing",
    description: "Sections de tarification et plans",
  },
  {
    name: "Footer",
    slug: "footer",
    description: "Pieds de page et informations",
  },
];
