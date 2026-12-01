import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AudiencePage from "@/components/AudiencePage";
import { audienceBySlug, audiences } from "@/data/audiences";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return audiences.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const a = audienceBySlug(slug);
  if (!a) return {};
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    alternates: { canonical: `https://heystax.ai/for/${a.slug}` },
    openGraph: {
      title: a.h1,
      description: a.metaDescription,
      url: `https://heystax.ai/for/${a.slug}`,
    },
  };
}

export default async function ForAudiencePage({ params }: PageProps) {
  const { slug } = await params;
  const a = audienceBySlug(slug);
  if (!a) notFound();
  return <AudiencePage a={a} />;
}
