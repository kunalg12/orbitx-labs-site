import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DESIGN_DEMOS, getDesignDemo } from "@/lib/demos";
import { DemoViewer } from "./DemoViewer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DESIGN_DEMOS.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDesignDemo(slug);
  if (!demo) return {};
  return {
    title: `${demo.title} — Live Design Preview`,
    description: demo.subtitle,
  };
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params;
  const demo = getDesignDemo(slug);
  if (!demo) notFound();

  return <DemoViewer demo={demo} />;
}
