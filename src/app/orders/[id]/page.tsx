import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { verifySession } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { CheckCircle2, Package, MapPin, Phone } from "lucide-react";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const session = token ? verifySession(token) : null;

  if (!session) {
    redirect("/login");
  }

  const order = await db.query.orders.findFirst({
    where: eq(orders.id, id),
    with: {
      items: {
        with: { product: true },
      },
    },
  });

  if (!order || order.userId !== session.userId) {
    notFound();
  }

  const statusColors: Record<string, string> = {
    pending: "text-yellow-600 bg-yellow-50",
    processing: "text-blue-600 bg-blue-50",
    shipped: "text-purple-600 bg-purple-50",
    delivered: "text-green-600 bg-green-50",
    cancelled: "text-red-600 bg-red-50",
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center mb-8">
          <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black text-blue-900 mb-2">Order Placed Successfully</h1>
          <p className="text-gray-500">
            Order #{order.id.slice(0, 8).toUpperCase()} — our team will contact you shortly to confirm.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-blue-900">Order Details</h2>
            <span
              className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${statusColors[order.status]}`}
            >
              {order.status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Delivery Address</p>
                <p className="text-gray-800">{order.deliveryAddress}, {order.city}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Contact Phone</p>
                <p className="text-gray-800">{order.phone}</p>
              </div>
            </div>
          </div>

          {order.notes && (
            <div className="bg-gray-50 p-4 rounded-xl text-sm text-gray-600 mb-6">
              <span className="font-bold">Notes: </span>{order.notes}
            </div>
          )}

          <div className="space-y-4 border-t pt-6">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="bg-gray-100 w-12 h-12 rounded-xl flex items-center justify-center text-gray-400">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{item.product.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-bold text-blue-900">{formatPrice(Number(item.price) * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="border-t pt-6 mt-6 flex justify-between items-end">
            <span className="font-bold text-gray-900">Total</span>
            <span className="text-2xl font-black text-blue-900">{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/orders"
            className="flex-1 text-center bg-white border-2 border-gray-100 text-gray-700 font-bold py-4 rounded-xl hover:bg-gray-50"
          >
            View All Orders
          </Link>
          <Link
            href="/shop"
            className="flex-1 text-center bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}