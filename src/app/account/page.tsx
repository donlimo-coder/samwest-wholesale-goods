"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User, Package, MapPin, Settings, LogOut, CreditCard } from "lucide-react";
import Link from "next/link";

type SessionUser = {
  id: string;
  email: string;
  role: "customer" | "wholesale" | "admin";
};

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (!data.user) {
          router.push("/login");
          return;
        }
        setUser(data.user);
        setLoading(false);
      });
  }, [router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  if (loading || !user) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <p className="text-gray-400 font-bold">Loading...</p>
      </div>
    );
  }

  const initials = user.email.slice(0, 2).toUpperCase();

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-black text-blue-900 mb-10">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-2">
            {[
              { label: "Dashboard", icon: User, href: "/account", active: true },
              { label: "My Orders", icon: Package, href: "/orders", active: false },
              { label: "Addresses", icon: MapPin, href: "/account/addresses", active: false },
              { label: "Payment Methods", icon: CreditCard, href: "/account/payments", active: false },
              { label: "Settings", icon: Settings, href: "/account/settings", active: false },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${
                  item.active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white text-gray-500 hover:bg-blue-50 hover:text-blue-600 border border-gray-100 shadow-sm"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all text-left mt-8"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </aside>

          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
              <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-black shadow-inner">
                {initials}
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-black text-blue-900 mb-1">{user.email}</h2>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-3">
                  <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                    {user.role === "wholesale" ? "Wholesale Buyer" : "Customer"}
                  </span>
                  <span className="bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                    Account Active
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
              <Package className="w-10 h-10 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">
                You haven&apos;t placed any orders yet.
              </p>
              <Link
                href="/shop"
                className="inline-block mt-4 text-blue-600 font-bold hover:underline"
              >
                Start Shopping →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}