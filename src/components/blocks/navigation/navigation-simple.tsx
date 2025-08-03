export function NavigationSimple() {
  return (
    <nav className="border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold">LumenUI</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors">Accueil</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">Blocs</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  );
}

