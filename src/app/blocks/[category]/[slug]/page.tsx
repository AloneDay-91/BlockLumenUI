import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlockBySlug, getCategoryBySlug, getAllBlocks } from "@/lib/blocks";
import { BlockPageClient } from "@/components/block-page-client";

interface BlockPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const blocks = getAllBlocks();
  return blocks.map((block) => ({
    category: block.category,
    slug: block.slug,
  }));
}

export default async function BlockPage({ params }: BlockPageProps) {
  const { category: categorySlug, slug } = await params;
  const block = getBlockBySlug(slug);
  const category = getCategoryBySlug(categorySlug);

  if (!block || !category || block.category !== categorySlug) {
    notFound();
  }

  return <BlockPageClient block={block} category={category} />;
}
