import { db } from "@/db";
import { products } from "@/db/schema";
import { like, or } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (!q) {
    return NextResponse.json([]);
  }

  const results = await db.select().from(products)
    .where(or(
      like(products.name, `%${q}%`),
      like(products.brand || '', `%${q}%`)
    ))
    .limit(10);

  return NextResponse.json(results);
}
