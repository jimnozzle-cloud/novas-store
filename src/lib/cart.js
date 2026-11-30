const CART_KEY = "nova_cart";

export function getCart() {
  if (typeof window === "undefined") return [];

  try {
    const cart = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );

    // Remove old invalid products
    return cart.filter(item => item.id != null);
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(
    CART_KEY,
    JSON.stringify(cart)
  );

  window.dispatchEvent(new Event("cart-updated"));
}

export function addToCart(product) {
  const cart = getCart();

  const existing = cart.find(
    item => item.id === product.id
  );

  if (existing) {
    if (existing.quantity < Number(product.stock)) {
      existing.quantity += 1;
    }
  } else {
    if (Number(product.stock) <= 0) return cart;

    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart(cart);

  return cart;
}

export function updateQuantity(productId, quantity) {
  const cart = getCart();

  const updated = cart.map(item => {
    if (item.id === productId) {
      return {
        ...item,
        quantity: Math.max(
          1,
          Math.min(Number(quantity), Number(item.stock))
        )
      };
    }

    return item;
  });

  saveCart(updated);
  return updated;
}

export function removeFromCart(productId) {
  const updated = getCart().filter(
    item => item.id !== productId
  );

  saveCart(updated);
  return updated;
}

export function getCartTotal() {
  return getCart().reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );
}