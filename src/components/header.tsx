'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';
import {StackIcon} from "@radix-ui/react-icons";
import {ChevronRight, Menu} from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function HeroHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b sm:bg-background/95 bg-background sm:backdrop-blur sm:supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center mx-auto">
        {/* Logo */}
        <div className="mr-4 flex">
          <Link className="mr-6 flex items-center space-x-2" href="/">
            <span className="flex items-center font-bold">
              <span className="border p-2 m-2 inline-flex items-center justify-center rounded-md text-muted-foreground">
                <StackIcon />
              </span>
              <span className="hidden sm:inline-block">BlockLumen/UI</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Blocs</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                          href="/blocks"
                        >
                          <StackIcon className="h-6 w-6" />
                          <div className="mb-2 mt-4 text-lg font-medium">
                            Tous les blocs
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Explorez notre collection complète de composants prêts à l'emploi.
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/blocks/hero" title="Hero">
                      Sections d'en-tête et de présentation
                    </ListItem>
                    <ListItem href="/blocks/navigation" title="Navigation">
                      Barres de navigation et menus
                    </ListItem>
                    <ListItem href="/blocks/pricing" title="Pricing">
                      Sections de tarification et plans
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/components" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Components
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/examples" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Examples
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right side actions */}
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden md:block">
            <Button variant="outline" size="sm" asChild>
              <Link href="/blocks">
                <span className="flex items-center space-x-2">
                  <span className="text-xs">Explorer les blocs</span>
                  <ChevronRight strokeWidth="1" className="w-4" />
                </span>
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-4 w-4" />
          </Button>

          <ModeToggle />
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur">
          <nav className="container py-3 px-3 space-y-3">
            <Link
              href="/blocks"
              className="block text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blocs
            </Link>
            <Link
              href="/components"
              className="block text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Components
            </Link>
            <Link
              href="/examples"
              className="block text-sm font-medium text-foreground/60 hover:text-foreground transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Examples
            </Link>
            <div className="pt-3 border-t">
              <Button variant="outline" size="sm" asChild>
                <Link href="/blocks" onClick={() => setMobileMenuOpen(false)}>
                  <span className="flex items-center space-x-2">
                    <span className="text-xs">Explorer les blocs</span>
                    <ChevronRight strokeWidth="1" className="w-4" />
                  </span>
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

const ListItem = ({ className, title, children, ...props }: {
  className?: string;
  title: string;
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}

// Export pour le layout
export function Header() {
  return <HeroHeader />;
}