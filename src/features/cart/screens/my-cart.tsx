import { useCartStore } from "@/common/store/cart-store";
import { CartItem } from "../components/cart-item";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export function MyCart() {
  const { cart } = useCartStore();


  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );


  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <ShoppingBag size={64} className="text-gray-400" />
        <h2 className="text-2xl font-bold text-gray-700">
          Tu carrito está vacío
        </h2>
        <p className="text-gray-500">
          Agrega productos para empezar a comprar
        </p>
        <Link
          to="/products"
          className="bg-blue-600 dark:bg-blue-700 text-white px-6 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Mi Carrito</h1>


      <div className="flex flex-col gap-4 mb-6">
        {cart.map((product) => (
          <CartItem key={product.id} product={product} />
        ))}
      </div>

      <div className="border-t border-gray-300 pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-semibold">Total:</span>
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            S/. {total.toFixed(2)}
          </span>
        </div>

        <button className="w-full bg-orange-500 dark:bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-600 dark:hover:bg-orange-700 font-semibold transition-colors">
          Proceder al pago
        </button>
      </div>
    </div>
  );
}