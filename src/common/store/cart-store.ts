import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../../types/types";

interface CartItem extends Product {
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  addProductToCart: (value: Product) => void;
  removeProductFromCart: (productId: number) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],

      addProductToCart: (newProduct) =>
        set((state) => {
          const existingProduct = state.cart.find(
            (item) => item.id === newProduct.id
          );

          if (existingProduct) {
            return {
              cart: state.cart.map((item) =>
                item.id === newProduct.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          return {
            cart: [...state.cart, { ...newProduct, quantity: 1 }],
          };
        }),

      removeProductFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),

      increaseQuantity: (productId) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        })),

      decreaseQuantity: (productId) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === productId && item.quantity > 1
              ? { ...item, quantity: item.quantity - 1 }
              : item
          ),
        })),
    }),
    {
      name: "cart-storage",
    }
  )
);