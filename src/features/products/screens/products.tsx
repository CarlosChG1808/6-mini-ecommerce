import useSWR from "swr";
import type { Product } from "@/types/types";
import { fetcher } from "@/util/fetcher";
import { ProductCard } from "@/features/products/components/product-card/product-card";

export function Products() {
  const { data: products, isLoading, error } = useSWR<Product[]>(
    "https://fakestoreapi.com/products",
    fetcher
  );

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-red-500 text-xl font-semibold">
          Error al cargar los productos
        </p>
        <p className="text-gray-600">{error.message}</p>
      </div>
    );
  }

  if (isLoading || !products) {
    return (
      <div className="p-6 flex justify-center gap-4 flex-wrap w-full">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-xl p-4 w-3xs flex flex-col gap-4 animate-pulse"
          >
            <div className="w-20 h-5 bg-gray-300 rounded-full"></div>
            <div className="w-full h-36 bg-gray-300 rounded"></div>
            <div className="w-full h-4 bg-gray-300 rounded"></div>
            <div className="w-3/4 h-4 bg-gray-300 rounded"></div>
            <div className="w-1/2 h-6 bg-gray-300 rounded"></div>
          </div>
        ))}
      </div>
    );
  }


  return (
    <div className="p-6 flex justify-center gap-4 flex-wrap w-full">
      {products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
}