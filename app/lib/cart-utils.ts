// lib/cart-utils.ts

export type CartItem = {
  id: string;
  model: string;
  price: string;
  quantity: number;
  img: string;
};

export const getCartItems = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem("cartItems");
  return saved ? JSON.parse(saved) : [];
};

export const addToCart = (product: Omit<CartItem, "quantity">) => {
  const cart = getCartItems();
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  // Save detailed items
  localStorage.setItem("cartItems", JSON.stringify(cart));
  
  // Update total count for Navbar
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  localStorage.setItem("cartCount", totalCount.toString());

  // Notify all components to update
  window.dispatchEvent(new Event("cartUpdated"));
};