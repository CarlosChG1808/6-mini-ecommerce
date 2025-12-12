import { Minus, Plus, Trash2 } from "lucide-react";
import type { Product } from "@/common/types";
import { useCartStore } from "@/common/store/cart-store";

interface CartItemProps {
  product: Product & { quantity: number };
}

export const CartItem = ({ product }: CartItemProps) => {
  const { removeProductFromCart, increaseQuantity, decreaseQuantity } =
    useCartStore();

  const { id, image, title, price, quantity } = product;

  return (
    <div className="border border-gray-600/50 rounded-xl p-4 flex gap-4">
      <img
        src={image}
        alt={title}
        className="w-20 h-20 object-cover rounded-lg"
      />

      <div className="flex-1 flex flex-col gap-2">
        <h3 className="text-sm font-bold">{title}</h3>
        <p className="text-lg font-semibold">S/. {price.toFixed(2)}</p>

        <div className="flex items-center gap-3">
          <button
            onClick={() => decreaseQuantity(id)}
            className="bg-gray-200 hover:bg-gray-300 rounded-full p-1"
            disabled={quantity === 1}
          >
            <Minus size={16} />
          </button>

          <span className="text-sm font-medium w-8 text-center">
            {quantity}
          </span>

          <button
            onClick={() => increaseQuantity(id)}
            className="bg-gray-200 hover:bg-gray-300 rounded-full p-1"
          >
            <Plus size={16} />
          </button>
        </div>

        <p className="text-sm text-gray-600">
          Subtotal: S/. {(price * quantity).toFixed(2)}
        </p>
      </div>

      <button
        onClick={() => removeProductFromCart(id)}
        className="text-red-500 hover:text-red-700"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};