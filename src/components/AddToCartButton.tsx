"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Check } from "lucide-react";

export default function AddToCartButton({
  productId,
  moq,
}: {
  productId: string;
  moq: number;
}) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(moq);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  function decrease() {
    setQuantity((q) => Math.max(moq, q - 1));
  }

  function increase() {
    setQuantity((q) => q + 1);
  }

  async function handleAddToCart() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to add to cart");
        setLoading(false);
        return;
      }

      setAdded(true);
      setLoading(false);
      setTimeout(() => setAdded(false), 2000);
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-2">
        <div className="flex items-center border rounded-xl w-fit">
          <button
            onClick={decrease}
            className="px-4 py-3 hover:bg-gray-100 transition-colors"
            type="button"
          >
            -
          </button>
          <span className="w-16 text-center font-bold">{quantity}</span>
          <button
            onClick={increase}
            className="px-4 py-3 hover:bg-gray-100 transition-colors"
            type="button"
          >
            +
          </button>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={loading}
          type="button"
          className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 disabled:opacity-60"
        >
          {added ? (
            <>
              <Check className="w-5 h-5" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              {loading ? "Adding..." : "Add to Cart"}
            </>
          )}
        </button>
      </div>
      {error && <p className="text-red-600 text-sm font-medium">{error}</p>}
      <p className="text-xs text-gray-400">Minimum order: {moq} units</p>
    </div>
  );
}