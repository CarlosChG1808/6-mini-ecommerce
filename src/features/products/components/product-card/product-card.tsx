import type { Product } from "@/types/types";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const { category, description, image, price, title, id } = product;

  const linkTo = `/products/${id}`;

  return (
    <Link
      to={linkTo}
      className="border border-gray-600/50 dark:border-gray-400/30 rounded-xl p-4 w-3xs flex flex-col gap-4 bg-white dark:bg-slate-800 hover:shadow-2xl hover:scale-105 dark:hover:shadow-slate-700/50 transition-all duration-200"
    >
      <label className="w-fit px-2 rounded-3xl bg-blue-500/70 dark:bg-blue-600/70 text-[10px] text-white">
        {category}
      </label>
      <img className="w-full h-36 object-contain" src={image} alt={title} />
      <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="text-xs line-clamp-2 text-slate-700 dark:text-slate-300">{description}</p>
      <label className="text-slate-900 dark:text-slate-100 font-semibold">S/. {price}</label>
    </Link>
  );
};