'use client'

import React from 'react'
import {Layout, Navigation, CreditCard, FileText, Code2, Layers, ChevronRight} from 'lucide-react'
import { getAllCategories, getBlocksByCategory } from '@/lib/blocks'
import Link from 'next/link'
import {Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from "@/components/ui/button";

const categoryIcons = {
  hero: Layout,
  navigation: Navigation,
  pricing: CreditCard,
  footer: FileText,
  default: Code2
}

export function BlocksShowcase() {
  const categories = getAllCategories()

  return (
    <div className="mt-16 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Explorez nos composants</h2>
        <p className="text-muted-foreground text-lg">
          Découvrez toutes les catégories de blocs disponibles pour vos projets
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const IconComponent = categoryIcons[category.slug as keyof typeof categoryIcons] || categoryIcons.default
          const blocksCount = getBlocksByCategory(category.slug).length

          return (
            <Link
              key={category.slug}
              href={`/blocks/${category.slug}`}
              className="group"
            >
              <Card className="h-full hover:shadow-lg transition-all duration-200 group-hover:scale-105 border-border/50 bg-background/50 backdrop-blur-sm">
                  <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 text-primary">
                            <IconComponent className="size-5" />
                            </div>
                          <h3>{category.name}</h3>
                      </CardTitle>
                      <CardDescription>
                          <p className="text-muted-foreground text-sm text-left">
                              {category.description}
                          </p>
                      </CardDescription>
                      <CardAction>
                            <Button size="icon" variant="ghost">
                                <ChevronRight strokeWidth="1"/>
                            </Button>
                      </CardAction>
                  </CardHeader>
                  <CardContent>
                      <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            {blocksCount} composant{blocksCount > 1 ? 's' : ''}
                          </span>
                      </div>
                  </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="text-center mt-12">
          <Button variant="default" size="lg" asChild>
              <Link href="/blocks" className="flex items-center justify-center gap-2">
                  <Layers className="size-4" />
                  Voir tous les blocs
              </Link>
          </Button>
      </div>
    </div>
  )
}
