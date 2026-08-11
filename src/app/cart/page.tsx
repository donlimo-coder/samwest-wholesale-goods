"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { formatPrice } from "@/lib/utils";

type CartItem = {
  id: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    brand: string | null;
    image: string | null;
    unit: string | null;
    moq: number;
    retailPrice: string;
    wholesalePrice: string;
  };
};

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  async function loadCart() {
    const res = await fetch("/api/cart");
    if (res.status === 401) {
      router.push("/login");
      return;
    }
    const data = await res.json();
    setItems(data.items || []);
    setLoading(false);
  }

  async function updateQty(id: string, moq: number, delta: number, current: number) {
    const newQty = Math.max(moq, current + delta);
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
    await fetch(`/api/cart/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: newQty }),
    });
  }

  async function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
    await fetch(`/api/cart/${id}`, { method: "DELETE" });
  }

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <p className="text-gray-400 font-bold">Loading your cart...</p>
      </div>
    );
  }

  const subtotal = items.reduce(
    (acc, item) => acc + Number(item.product.retailPrice) * item.quantity,
    0
  );
  const wholesaleSavings = items.reduce(
    (acc, item) =>
      acc +
      (Number(item.product.retailPrice) - Number(item.product.wholesalePrice)) * item.quantity,
    0
  );
  const total = subtotal - wholesaleSavings;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-blue-900 mb-8 flex items-center gap-3">
          <ShoppingBag className="w-8 h-8" />
          Your Shopping Cart
        </h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6"
                >
                  <div className="w-full md:w-32 aspect-square bg-gray-50 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={item.product.image || ""}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-xs text-blue-600 font-bold mb-1">{item.product.brand}</p>
                          <h3 className="font-bold text-gray-900 text-lg leading-tight">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-gray-500">{item.product.unit}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-600 p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-bold text-blue-900">
                          {formatPrice(item.product.wholesalePrice)}
                        </span>
                        <span className="text-gray-400 line-through text-xs">
                          {formatPrice(item.product.retailPrice)}
                        </span>
                        <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded uppercase">
                          Wholesale Tier Applied
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-between items-end mt-6">
                      <div className="flex items-center border rounded-lg bg-gray-50">
                        <button
                          onClick={() => updateQty(item.id, item.product.moq, -1, item.quantity)}
                          className="px-3 py-1.5 hover:bg-gray-200 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center font-bold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.id, item.product.moq, 1, item.quantity)}
                          className="px-3 py-1.5 hover:bg-gray-200 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500 mb-1">Subtotal</p>
                        <p className="text-xl font-black text-blue-900">
                          {formatPrice(Number(item.product.wholesalePrice) * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                <div className="flex items-center gap-3 text-blue-800">
                  <ShieldCheck className="w-6 h-6 shrink-0" />
                  <div>
                    <p className="font-bold">Wholesale Guarantee</p>
                    <p className="text-sm">
                      You are saving <span className="font-black">{formatPrice(wholesaleSavings)}</span>{" "}
                      compared to retail prices by buying in bulk quantities.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-6 border-b">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Retail Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Wholesale Discount</span>
                    <span>-{formatPrice(wholesaleSavings)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className="text-xs font-bold uppercase text-blue-600">Calculated at Checkout</span>
                  </div>
                </div>

                <div className="pt-6 border-t mb-8">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-3xl font-black text-blue-900">{formatPrice(total)}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 text-right mt-1">Inclusive of VAT where applicable</p>
                </div>

                <Link
                  href="/checkout"
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 mb-4"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link href="/shop" className="block text-center text-gray-500 font-bold text-sm hover:text-blue-600 transition-colors">
                  Continue Shopping
                </Link>

                <div className="mt-8 pt-8 border-t space-y-4">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>Free delivery for orders above KSh 20,000</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>Secure and encrypted payment processing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-gray-100 max-w-2xl mx-auto">
            <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-600">
              <ShoppingBag className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-10 text-lg">
              Looks like you haven&apos;t added anything to your wholesale cart yet. Start shopping and save more!
            </p>
            <Link href="/shop" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg inline-block">
              Start Shopping Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}