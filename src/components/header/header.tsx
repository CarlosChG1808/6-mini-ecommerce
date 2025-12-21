import { Home, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "@/common/store/cart-store";
import { ThemeToggler } from "@/components/theme-toggler/theme-toggler";
import { AppSidebar } from "@/components/app-sidebar/app-sidebar";
import { useState } from "react";

export const Header = () => {
  const { cart } = useCartStore();
  const [openCart, setOpenCart] = useState<boolean>(false);

  return (
    <div className="relative flex px-4 items-center justify-between h-16 bg-blue-600 dark:bg-blue-800 text-white transition-colors">
      <div className="flex items-center gap-4">
        <AppSidebar />
        
        <Link to={"/"}>
          <Home />
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to={"/products"} className="hover:opacity-80 transition-opacity">
          Tienda
        </Link>
        
        <ThemeToggler />

        <button
          className="cursor-pointer relative"
          onClick={() => setOpenCart(!openCart)}
        >
          <ShoppingCart />
          <label className="bg-blue-600 text-xs rounded-full w-4 h-4 absolute -top-2 -right-2 flex items-center justify-center">
            {cart.length}
          </label>
        </button>
      </div>

      {openCart && (
        <div className="absolute right-5 top-14 max-w-[280px] bg-white dark:bg-gray-800 text-black dark:text-white border border-gray-950/30 dark:border-gray-700 h-fit rounded-lg flex flex-col gap-6 p-2 z-50 shadow-lg transition-colors">
          {cart.map((product) => (
            <div key={product.id} className="flex items-center gap-4">
              <img
                src={product.image}
                alt={product.title}
                className="h-10 w-10 rounded-lg object-cover"
              />
              <h3 className="text-xs">{product.title}</h3>
            </div>
          ))}

          <Link
            to="/cart"
            onClick={() => setOpenCart(false)}
            className="bg-orange-500 dark:bg-orange-600 text-white text-center py-2 rounded-md hover:bg-orange-600 dark:hover:bg-orange-700 font-semibold text-sm transition-colors"
          >
            Ver carrito completo
          </Link>
        </div>
      )}
    </div>
  );
};