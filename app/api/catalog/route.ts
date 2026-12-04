import { NextResponse } from "next/server";
import { catalog } from "@/lib/catalog";

export function GET() {
  return NextResponse.json(
    { version: "0.1.0", count: catalog.length, items: catalog.map(({ id, title, category, description, tags, kind }) => ({ id, title, category, description, tags, kind })) },
    { headers: { "Cache-Control": "public, max-age=60, s-maxage=300" } }
  );
}
