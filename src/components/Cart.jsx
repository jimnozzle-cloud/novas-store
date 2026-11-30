import { useEffect, useState } from "react";

import {
  getCart,
  updateQuantity,
  removeFromCart
} from "../lib/cart";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());

    const refreshCart = () => {
      setCart(getCart());
    };

    window.addEventListener("cart-updated", refreshCart);

    return () => {
      window.removeEventListener("cart-updated", refreshCart);
    };
  }, []);

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const formatPrice = price =>
    new Intl.NumberFormat("en-KE", {
      style: "currency",
      currency: "KES",
      maximumFractionDigits: 0
    }).format(price);

  if (cart.length === 0) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
        <div className="text-6xl mb-6">🛒</div>

        <h1 className="text-3xl font-bold mb-3">
          Your cart is empty
        </h1>

        <p className="text-gray-500 mb-6">
          Discover something you love in our collection.
        </p>

        <a
          href="/"
          className="bg-black text-white px-8 py-3 rounded-full"
        >
          Explore products
        </a>
      </section>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-5 py-16">

      <div className="mb-10">
        <p className="text-sm text-gray-500 mb-2">
          NOVA / CART
        </p>

        <h1 className="text-4xl font-bold">
          Your Shopping Cart
        </h1>

        <p className="text-gray-500 mt-2">
          {cart.length} different products in your cart.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">

        {/* Cart products */}

        <div className="lg:col-span-2 space-y-6">

          {cart.map(item => (

            <article
              key={item.id}
              className="flex gap-5 border-b border-gray-200 pb-6"
            >

              <img
  src={item.image_url}
  alt={item.name}
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
  className="w-28 h-28 object-cover rounded-xl bg-gray-100"
/>
              <div className="flex-1">

                <div className="flex justify-between gap-3">

                  <div>
                    <h2 className="font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      {item.category_name}
                    </p>
                  </div>

                  <p className="font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                </div>

                <p className="text-sm text-gray-500 mt-3">
                  {formatPrice(item.price)} each
                </p>

                <div className="flex items-center justify-between mt-4">

                  <div className="flex items-center border rounded-lg">

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                      className="px-3 py-2"
                    >
                      −
                    </button>

                    <span className="px-3">
                      {item.quantity}
                    </span>

                    <button
                      disabled={item.quantity >= item.stock}
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                      className="px-3 py-2 disabled:opacity-30"
                    >
                      +
                    </button>

                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm"
                  >
                    Remove
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* Order summary */}

        <aside className="bg-gray-50 rounded-2xl p-7 h-fit">

          <h2 className="text-xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4 text-gray-600">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="flex justify-between mb-5 text-gray-600">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="border-t pt-5 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <button
            onClick={() => alert("Checkout coming soon!")}
            className="w-full bg-black text-white py-4 rounded-xl mt-7 hover:bg-gray-800 transition"
          >
            Proceed to Checkout
          </button>

          <button
  onClick={() => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/#products";
    }
  }}
  className="block w-full text-center text-sm text-gray-500 mt-5"
>
  ← Continue shopping
</button>

        </aside>

      </div>

    </main>
  );
}
