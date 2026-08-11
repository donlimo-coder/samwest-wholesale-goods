import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { cartItems, orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifySession } from "@/lib/auth";

function getSession(req: NextRequest) {
  const token = req.cookies.get("session")?.value;
  if (!token) return null;
  return verifySession(token);
}

export async function POST(req: NextRequest) {
  const session = getSession(req);
  if (!session) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const { deliveryAddress, city, phone, notes } = await req.json();

  if (!deliveryAddress || !city || !phone) {
    return NextResponse.json(
      { error: "Delivery address, city, and phone are required" },
      { status: 400 }
    );
  }

  const cart = await db.query.cartItems.findMany({
    where: eq(cartItems.userId, session.userId),
    with: { product: true },
  });

  if (cart.length === 0) {
    return NextResponse.json({ error: "Your cart is empty" }, { status: 400 });
  }

  const total = cart.reduce(
    (acc, item) => acc + Number(item.product.wholesalePrice) * item.quantity,
    0
  );

  const [order] = await db
    .insert(orders)
    .values({
      userId: session.userId,
      total: total.toFixed(2),
      deliveryAddress,
      city,
      phone,
      notes: notes || null,
    })
    .returning();

  await db.insert(orderItems).values(
    cart.map((item) => ({
      orderId: order.id,
      productId: item.productId,
      quantity: item.quantity,
      price: item.product.wholesalePrice,
    }))
  );

  await db.delete(cartItems).where(eq(cartItems.userId, session.userId));

  return NextResponse.json({ orderId: order.id });
}