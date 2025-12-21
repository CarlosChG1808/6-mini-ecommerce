import { Minus, Plus, Trash2 } from "lucide-react";
import type { Product } from "@/types/types";
import { useCartStore } from "@/common/store/cart-store";

interface CartItemProps {
  product: Product & { quantity: number };
}

export const CartItem = ({ product }: CartItemProps) => {
  const { removeProductFromCart, increaseQuantity, decreaseQuantity } =
    useCartStore();

  const { id, image, title, price, quantity } = product;

  return (
    <div className="border border-gray-600/50 dark:border-gray-500/30 rounded-xl p-4 flex gap-4 bg-white dark:bg-slate-800 transition-colors">
      <img
        src={image}
        alt={title}
        className="w-20 h-20 object-contain rounded-lg"
      />

      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        <p className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          S/. {price.toFixed(2)}
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={() => decreaseQuantity(id)}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full p-1 transition-colors disabled:opacity-50"
            disabled={quantity === 1}
          >
            <Minus size={16} className="text-slate-900 dark:text-slate-100" />
          </button>

          <span className="text-sm font-medium w-8 text-center text-slate-900 dark:text-slate-100">
            {quantity}
          </span>

          <button
            onClick={() => increaseQuantity(id)}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full p-1 transition-colors"
          >
            <Plus size={16} className="text-slate-900 dark:text-slate-100" />
          </button>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          Subtotal: S/. {(price * quantity).toFixed(2)}
        </p>
      </div>

      <button
        onClick={() => removeProductFromCart(id)}
        className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};