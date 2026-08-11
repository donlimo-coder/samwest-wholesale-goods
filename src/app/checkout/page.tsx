"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, ShoppingBag, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/utils";

type CartItem = {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    image: string | null;
    unit: string | null;
    retailPrice: string;
    wholesalePrice: string;
  };
};

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    deliveryAddress: "",
    city: "",
    phone: "",
    notes: "",
  });

  useEffect(() => {
    fetch("/api/cart")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (!data) return;
        if (!data.items || data.items.length === 0) {
          router.push("/cart");
          return;
        }
        setItems(data.items);
        setLoading(false);
      });
  }, [router]);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Checkout failed");
        setSubmitting(false);
        return;
      }

      router.push(`/orders/${data.orderId}`);
    } catch {
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <p className="text-gray-400 font-bold">Loading checkout...</p>
      </div>
    );
  }

  const subtotal = items.reduce(
    (acc, item) => acc + Number(item.product.retailPrice) * item.quantity,
    0
  );
  const savings = items.reduce(
    (acc, item) =>
      acc +
      (Number(item.product.retailPrice) - Number(item.product.wholesalePrice)) * item.quantity,
    0
  );
  const total = subtotal - savings;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/cart" className="bg-white p-2 rounded-full border shadow-sm hover:text-blue-600">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-3xl font-black text-blue-900">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-blue-900 mb-8 flex items-center gap-3">
                <MapPin className="w-6 h-6" /> Delivery Information
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm font-medium rounded-xl p-4 mb-6">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-gray-700">Delivery Address</label>
                  <input
                    type="text"
                    required
                    value={form.deliveryAddress}
                    onChange={(e) => update("deliveryAddress", e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Plot 45, Riverside Drive"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Town / City</label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => update("city", e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Kericho"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="+254 700 000 000"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-gray-700">Delivery Notes (Optional)</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
                    placeholder="e.g. Leave at the security desk"
                  />
                </div>
              </div>

              <div className="mt-8 bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800">
                  Payment is by bank transfer or cash on delivery. Our team will contact you on the
                  phone number above to confirm your order and arrange payment.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-8 w-full bg-blue-600 text-white font-black px-10 py-4 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 disabled:opacity-60"
              >
                {submitting ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" /> Order Summary
              </h3>

              <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-xl shrink-0 overflow-hidden">
                      <img src={item.product.image || ""} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-gray-900 truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity} {item.product.unit}</p>
                      <p className="font-bold text-xs text-blue-600 mt-1">
                        {formatPrice(Number(item.product.wholesalePrice) * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Retail Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-green-600 font-bold">
                  <span>Wholesale Savings</span>
                  <span>-{formatPrice(savings)}</span>
                </div>
                <div className="pt-4 flex justify-between items-end">
                  <span className="font-black text-blue-900">Total</span>
                  <span className="text-2xl font-black text-blue-900">{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}