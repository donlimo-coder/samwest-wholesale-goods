import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("session")?.value;

  if (!token) {
    return NextResponse.json({ user: null });
  }

  const session = verifySession(token);

  if (!session) {
    return NextResponse.json({ user: null });
  }

  return NextResponse.json({
    user: { id: session.userId, email: session.email, role: session.role },
  });
}