import { blockRegistry, categories, type Block, type BlockCategory } from "@/registry/blocks";

export function getBlockBySlug(slug: string): Block | null {
  return blockRegistry.find(block => block.slug === slug) || null;
}

export function getBlocksByCategory(categorySlug: string): Block[] {
  return blockRegistry.filter(block => block.category === categorySlug);
}

export function getCategoryBySlug(slug: string): BlockCategory | null {
  return categories.find(category => category.slug === slug) || null;
}

export function getAllBlocks(): Block[] {
  return blockRegistry;
}

export function getAllCategories(): BlockCategory[] {
  return categories.map(category => ({
    ...category,
    blocks: getBlocksByCategory(category.slug)
  }));
}

export function searchBlocks(query: string): Block[] {
  const lowercaseQuery = query.toLowerCase();
  return blockRegistry.filter(block =>
    block.name.toLowerCase().includes(lowercaseQuery) ||
    block.description.toLowerCase().includes(lowercaseQuery) ||
    block.tags?.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
}
