import useSWR from "swr";
import { AppCarousel } from "@/components/app-carousel/app-carousel";
import { CategoryCard } from "@/components/category-card/category-card";
import { fetcher } from "@/util/fetcher";
import { CATEGORY_CONFIG } from "@/common/constants/category-config";
import type { Category } from "@/types/types";

export function Home() {
  const { data: apiCategories, isLoading, error } = useSWR<string[]>(
    "https://fakestoreapi.com/products/categories",
    fetcher
  );

  const categories: Category[] | undefined = apiCategories?.map((apiCategory, index) => ({
    id: index + 1,
    name: CATEGORY_CONFIG[apiCategory]?.name || apiCategory,
    apiCategory: apiCategory,
    image: CATEGORY_CONFIG[apiCategory]?.image || "",
  }));

  return (
    <div className="w-full">
      <section className="mb-12">
        <AppCarousel />
      </section>

      <section className="px-6 pb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-900 dark:text-slate-100">
          Explora por categorías
        </h2>

        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[...Array(4)].map((_, index) => (
              <div
                key={index}
                className="h-48 md:h-56 lg:h-64 bg-gray-300 dark:bg-gray-700 rounded-lg animate-pulse"
              />
            ))}
          </div>
        )}

        {error && (
          <p className="text-red-500 dark:text-red-400">
            Error al cargar las categorías
          </p>
        )}

        {categories && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}