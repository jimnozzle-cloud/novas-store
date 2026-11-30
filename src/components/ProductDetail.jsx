import { useEffect, useState } from "react";
import { addToCart } from "../lib/cart";

const API_URL =
  import.meta.env.PUBLIC_API_URL || "http://localhost:5000";

export default function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const slug = new URLSearchParams(
      window.location.search
    ).get("slug");

    if (!slug) {
      setError("No product selected.");
      setLoading(false);
      return;
    }

    async function fetchProduct() {
      try {
        const response = await fetch(
          `${API_URL}/api/products/${encodeURIComponent(slug)}`
        );

        if (!response.ok) {
          throw new Error("Product not found.");
        }

        const data = await response.json();
        setProduct(data.product);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, []);

  const formatPrice = price =>
    new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      maximumFractionDigits: 0
    }).format(Number(price));

  if (loading) {
    return <p className="p-10 text-center">Loading product...</p>;
  }

  if (error || !product) {
    return <p className="p-10 text-center">{error}</p>;
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <a href="/" className="text-sm text-gray-400">
        ← Back to collection
      </a>

      <div className="grid md:grid-cols-2 gap-12 mt-10 items-center">
        <div className="bg-[#111218] rounded-3xl overflow-hidden">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-[450px] object-cover"
          />
        </div>

        <div>
          <p className="text-purple-400 uppercase tracking-widest text-sm">
            {product.category_name}
          </p>

          <h1 className="text-4xl font-bold mt-4">
            {product.name}
          </h1>

          <p className="text-2xl font-semibold mt-6">
            {formatPrice(product.price)}
          </p>

          <p className="text-gray-400 leading-7 mt-6">
            {product.description}
          </p>

          <p className="mt-6 text-sm">
            {product.stock > 0
              ? `${product.stock} available`
              : "Out of stock"}
          </p>

          <button
            disabled={product.stock <= 0}
            onClick={() => {
              addToCart(product);
              alert("Product added to cart!");
            }}
            className="mt-8 w-full bg-purple-400 text-black font-bold py-4 rounded-full disabled:opacity-40"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}