import { useEffect, useState } from "react";
import gsap from "gsap";
import { addToCart } from "../lib/cart";

const API_URL =
  import.meta.env.PUBLIC_API_URL || "http://localhost:5000";

export default function ProductShowcase() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch(
          `${API_URL}/api/products`
        );

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();

        setProducts(data.products || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  useEffect(() => {
    if (!loading && products.length > 0) {
      gsap.fromTo(
        ".product-card",
        {
          y: 40,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out"
        }
      );
    }
  }, [loading, products]);

  const formatPrice = price =>
    new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      maximumFractionDigits: 0
    }).format(Number(price));

  return (
    <section className="products-section" id="products">

      <div className="section-heading">
        <span>OUR COLLECTION / 2026</span>

        <h2>Technology without limits.</h2>

        <p>
          Explore a collection designed to redefine possibilities.
        </p>
      </div>

      {loading && (
        <p className="products-message">
          Loading NOVA collection...
        </p>
      )}

      {error && (
        <p className="products-message">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="products-grid">

          {products.map(product => (

            <article
              className="product-card"
              key={product.id}
            >

              <div className="product-top">
                <span>
                  {product.category_name}
                </span>

                <span>
                  {product.stock > 0
                    ? "IN STOCK"
                    : "OUT OF STOCK"}
                </span>
              </div>

              <div className="product-image">

                <img
                  src={product.image_url}
                  alt={product.name}
                  loading="lazy"
                  onError={event => {
                    event.currentTarget.style.display = "none";
                  }}
                />

              </div>

              <div className="product-info">

                <a href={`/product?slug=${encodeURIComponent(product.slug)}`}>
  View Product ↗
</a>

                <p>{product.description}</p>

                <h3>{formatPrice(product.price)}</h3>

                <button
                  disabled={product.stock <= 0}
                  onClick={() => {
                    addToCart(product);
                    alert(`${product.name} added to cart!`);
                  }}
                  className="add-cart-button"
                >
                  {product.stock > 0
                    ? "Add to Cart"
                    : "Out of Stock"}
                </button>

              </div>

            </article>

          ))}

        </div>
      )}

    </section>
  );
}