import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cartItems } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { verifySession } from "@/lib/auth";

function getSession(req: NextRequest) {
  const token = req.cookies.get("session")?.value;
  if (!token) return null;
  return verifySession(token);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = getSession(req);
  if (!session) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const { quantity } = await req.json();

  if (!quantity || quantity < 1) {
    return NextResponse.json({ error: "Invalid quantity" }, { status: 400 });
  }

  await db
    .update(cartItems)
    .set({ quantity })
    .where(and(eq(cartItems.id, params.id), eq(cartItems.userId, session.userId)));

  return NextResponse.json({ success: true });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = getSession(req);
  if (!session) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  await db
    .delete(cartItems)
    .where(and(eq(cartItems.id, params.id), eq(cartItems.userId, session.userId)));

  return NextResponse.json({ success: true });
}