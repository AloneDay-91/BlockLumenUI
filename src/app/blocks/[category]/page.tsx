import { notFound } from "next/navigation";
import { getCategoryBySlug, getBlocksByCategory, getAllCategories } from "@/lib/blocks";
import { CategoryPageClient } from "@/components/category-page-client";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  const allBlocks = getBlocksByCategory(categorySlug);

  if (!category) {
    notFound();
  }

  return <CategoryPageClient category={category} allBlocks={allBlocks} />;
}
