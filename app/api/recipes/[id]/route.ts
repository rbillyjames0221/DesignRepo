import { NextRequest, NextResponse } from "next/server";
import { catalog, type CodeLanguage } from "@/lib/catalog";

const allowedLanguages: CodeLanguage[] = ["React TSX", "React JSX", "HTML + CSS", "Vue", "Svelte"];

export function generateStaticParams() {
  return catalog.map((item) => ({ id: item.id }));
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = catalog.find((entry) => entry.id === id);
  if (!item) return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
  const queryLanguage = request.nextUrl.searchParams.get("language");
  const language = queryLanguage && allowedLanguages.includes(queryLanguage as CodeLanguage)
    ? queryLanguage as CodeLanguage
    : "React TSX";
  return NextResponse.json({
    id: item.id,
    title: item.title,
    kind: item.kind,
    category: item.category,
    segment: item.segment || null,
    language,
    description: item.description,
    code: item.snippets[language],
    ux: item.ux || null,
    preview: "/preview/" + item.id
  }, { headers: { "Cache-Control": "public, max-age=120, s-maxage=3600" } });
}
