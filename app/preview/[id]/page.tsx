import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { catalog } from "@/lib/catalog";
import { LivePreview } from "@/components/live-preview";
import "./preview.css";

export function generateStaticParams() {
  return catalog.map((item) => ({ id: item.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = catalog.find((entry) => entry.id === id);
  return { title: item ? "Live Preview: " + item.title + " · DesignRepo" : "Preview not found", description: item?.description };
}
export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = catalog.find((entry) => entry.id === id);
  if (!item) notFound();
  return <LivePreview item={item}/>;
}
