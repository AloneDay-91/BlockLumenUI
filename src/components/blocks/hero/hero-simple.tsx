export function HeroSimple() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Créez des interfaces{" "}
          <span className="text-primary">exceptionnelles</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Block Lumen UI vous offre une collection de composants modernes et réutilisables pour construire rapidement vos projets web avec Tailwind CSS.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors">
            Explorer les composants
          </button>
          <button className="border border-border px-6 py-3 rounded-lg hover:bg-accent transition-colors">
            Documentation
          </button>
        </div>
      </div>
    </section>
  );
}

