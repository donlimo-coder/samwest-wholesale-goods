import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { cookies } from "next/headers";
import { verifySession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Package, ChevronRight } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export default async function OrdersPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const session = token ? verifySession(token) : null;

  if (!session) {
    redirect("/login");
  }

  const myOrders = await db.query.orders.findMany({
    where: eq(orders.userId, session.userId),
    orderBy: [desc(orders.createdAt)],
    with: {
      items: true,
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "text-green-600 bg-green-50";
      case "processing":
        return "text-blue-600 bg-blue-50";
      case "shipped":
        return "text-purple-600 bg-purple-50";
      case "pending":
        return "text-yellow-600 bg-yellow-50";
      case "cancelled":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-10">
          <h1 className="text-4xl font-black text-blue-900 mb-2">My Orders</h1>
          <p className="text-gray-500 font-medium">Track and manage your wholesale order history</p>
        </div>

        {myOrders.length > 0 ? (
          <div className="space-y-4">
            {myOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center shrink-0">
                    <Package className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-blue-900">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </h3>
                      <span
                        className={`px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${getStatusColor(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                      Placed on {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} items
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto md:gap-12 md:justify-end">
                  <div className="text-right">
                    <p className="text-xs text-gray-400 font-black uppercase tracking-widest mb-1">Total Amount</p>
                    <p className="text-2xl font-black text-blue-900">{formatPrice(order.total)}</p>
                  </div>
                  <Link
                    href={`/orders/${order.id}`}
                    className="bg-gray-50 text-gray-900 p-4 rounded-2xl hover:bg-blue-600 hover:text-white transition-all group"
                  >
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-gray-100">
            <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-600">
              <Package className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-2">No orders found</h2>
            <p className="text-gray-500 mb-8">You haven&apos;t placed any wholesale orders yet.</p>
            <Link href="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}