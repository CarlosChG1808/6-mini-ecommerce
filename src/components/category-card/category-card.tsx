import { Link } from "react-router-dom";
import type { Category } from "@/types/types";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard = ({ category }: CategoryCardProps) => {
  const { name, image, apiCategory } = category;

  return (
    <Link
      to={`/products?category=${apiCategory}`}
      className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
    >
      <div className="relative h-48 md:h-56 lg:h-64">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        

        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-white text-xl md:text-2xl font-bold text-center px-4">
            {name}
          </h3>
        </div>
      </div>
    </Link>
  );
};