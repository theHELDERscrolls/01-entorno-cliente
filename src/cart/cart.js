// Clave usada para almacenar el carrito en localStorage
const CART_KEY = "cart_sessions";

// Devuelve el array de sesiones guardadas en el carrito (desde localStorage)
export function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Comprueba si una sesión (por id) ya está en el carrito
export function isInCart(sessionId) {
  const cart = getCart();
  return cart.some((s) => s.id === sessionId);
}

// Añade una sesión al carrito si no existe ya (evita duplicados)
export function addToCart(session) {
  const cart = getCart();

  if (!cart.some((s) => s.id === session.id)) {
    cart.push(session);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
}
