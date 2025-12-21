import { Home, ShoppingBag, ShoppingCart, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import useSWR from "swr";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { fetcher } from "@/util/fetcher";
import { CATEGORY_CONFIG } from "@/common/constants/category-config";
import { ThemeToggler } from "../theme-toggler/theme-toggler";

export const AppSidebar = () => {
  const [open, setOpen] = useState(false);

  const { data: apiCategories } = useSWR<string[]>(
    "https://fakestoreapi.com/products/categories",
    fetcher
  );

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="p-2 hover:bg-white/20 rounded-md transition-colors">
          <Menu size={24} />
        </button>
      </SheetTrigger>
      
      <SheetContent side="left" className="w-[300px] sm:w-[400px] bg-white dark:bg-slate-900">
        <SheetHeader>
          <SheetTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100">Menú</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col gap-6 mt-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
              Navegación
            </h3>
            
            <Link
              to="/"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Home size={20} className="text-slate-900 dark:text-slate-100" />
              <span className="font-medium text-slate-900 dark:text-slate-100">Inicio</span>
            </Link>
            
            <Link
              to="/products"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ShoppingBag size={20} className="text-slate-900 dark:text-slate-100" />
              <span className="font-medium text-slate-900 dark:text-slate-100">Productos</span>
            </Link>
            
            <Link
              to="/cart"
              onClick={handleLinkClick}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ShoppingCart size={20} className="text-slate-900 dark:text-slate-100" />
              <span className="font-medium text-slate-900 dark:text-slate-100">Mi Carrito</span>
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
              Categorías
            </h3>
            
            {apiCategories?.map((apiCategory, index) => (
              <Link
                key={index}
                to={`/products?category=${apiCategory}`}
                onClick={handleLinkClick}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="text-sm text-slate-900 dark:text-slate-100">
                  {CATEGORY_CONFIG[apiCategory]?.name || apiCategory}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4 border-t dark:border-gray-700">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
              Configuración
            </h3>
            
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <span className="font-medium text-slate-900 dark:text-slate-100">Tema</span>
              <ThemeToggler />
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};