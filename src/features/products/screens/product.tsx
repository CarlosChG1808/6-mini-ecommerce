import useSWR from "swr";
import { useParams } from "react-router-dom";
import { Star } from "lucide-react";

import type { Product } from "@/types/types";
import { fetcher } from "@/util/fetcher";
import { useCartStore } from "@/common/store/cart-store";

export function Product() {
  const { id } = useParams();
  const { addProductToCart } = useCartStore();

  const { data: product, isLoading, error } = useSWR<Product>(
    `https://fakestoreapi.com/products/${id}`,
    fetcher
  );

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-red-500 text-xl font-semibold">
          Error al cargar el producto
        </p>
        <p className="text-gray-600">{error.message}</p>
      </div>
    );
  }

  if (isLoading || !product) {
    return (
      <div className="p-4">
        <div className="grid grid-cols-2 items-center gap-8 animate-pulse">

          <div className="mx-auto">
            <div className="w-64 h-64 bg-gray-300 rounded-lg"></div>
          </div>


          <div className="flex flex-col gap-4">
            <div className="w-3/4 h-8 bg-gray-300 rounded"></div>
            <div className="w-1/4 h-6 bg-gray-300 rounded"></div>
            <div className="w-1/3 h-10 bg-gray-300 rounded"></div>
            <div className="w-full h-20 bg-gray-300 rounded"></div>
            <div className="w-2/3 h-12 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="grid grid-cols-2 items-center">
        <div className="mx-auto">
          <img
            className="w-2xs h-36"
            src={product.image}
            alt={product.title}
          />
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold">{product.title}</h2>

          <span className="flex gap-2 items-center">
            <Star className="text-amber-400" size={20} />
            {product.ratting?.rate} ({product.ratting?.count})
          </span>

          <span className="text-2xl font-bold mb-4">
            ${product.price}
          </span>

          <p className="opacity-60">{product.description}</p>

          <button
            onClick={() => addProductToCart(product)}
            className="bg-blue-600 text-white w-3xs p-2 rounded-md hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
}