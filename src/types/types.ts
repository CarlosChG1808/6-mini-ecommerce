export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  ratting: Rating;
}

export interface Rating {
  rate: number;
  count: number;
}

export type Theme = "light" | "dark";

export interface Banner {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface Category {
  id: number;
  name: string;
  apiCategory: string;
  image: string;
}