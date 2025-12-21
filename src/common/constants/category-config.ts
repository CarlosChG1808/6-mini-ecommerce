interface CategoryConfig {
  apiCategory: string;
  name: string;
  image: string;
}

export const CATEGORY_CONFIG: Record<string, CategoryConfig> = {
  "electronics": {
    apiCategory: "electronics",
    name: "Electrónica",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
  },
  "jewelery": {
    apiCategory: "jewelery",
    name: "Joyería",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop",
  },
  "men's clothing": {
    apiCategory: "men's clothing",
    name: "Ropa de Hombre",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=400&h=300&fit=crop",
  },
  "women's clothing": {
    apiCategory: "women's clothing",
    name: "Ropa de Mujer",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop",
  },
};