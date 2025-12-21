# Mini E-commerce

> Modern e-commerce application built with React, TypeScript, and Vite. Shopping platform with cart management, dark mode, and API integration.

## Tech Stack

| Category             | Technology                    |
| -------------------- | ----------------------------- |
| **Framework**        | React 18 + Vite 6             |
| **Language**         | TypeScript 5                  |
| **Routing**          | React Router 7                |
| **State Management** | Zustand 5 (persist)           |
| **Data Fetching**    | SWR 2                         |
| **UI Framework**     | TailwindCSS 4 + shadcn/ui     |
| **Icons**            | Lucide React                  |
| **Carousel**         | Embla Carousel (shadcn)       |
| **API**              | FakeStore API                 |

## Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Git** for version control

## Getting Started

1. **Clone the repository**
```bash
   git clone <your-repo-url>
   cd 6-MINI-ECOMMERCE
```

2. **Install dependencies**
```bash
   npm install
```

3. **Start development server**
```bash
   npm run dev
```

   Server runs at `http://localhost:5173`

## Scripts

| Command          | Description                    |
| ---------------- | ------------------------------ |
| `npm run dev`    | Start development server       |
| `npm run build`  | Build for production           |
| `npm run preview`| Preview production build       |
| `npm run lint`   | Run ESLint                     |

## Architecture

The application follows a **Feature-Based Architecture** with clear separation of concerns.

### Project Structure
```
src/
├── app/                  # Route wrappers
├── assets/               # Static assets
├── common/               # Shared code
│   ├── constants/        # App constants (banners, theme-key, category-config)
│   └── store/            # Zustand stores (cart with persist)
├── components/           # Global reusable components
│   ├── app-carousel/     # Banner carousel with autoplay
│   ├── app-sidebar/      # Navigation sidebar menu
│   ├── category-card/    # Category display card
│   ├── header/           # Main navigation header
│   └── theme-toggler/    # Dark/Light mode switch
├── features/             # Feature modules (independent)
│   ├── cart/             # Shopping cart management
│   │   ├── components/   # CartItem component
│   │   └── screens/      # MyCart page
│   ├── home/             # Home page
│   │   └── screens/      # Home with carousel & categories
│   └── products/         # Product catalog
│       ├── components/   # ProductCard component
│       └── screens/      # Products list & Product detail
├── layout/               # Application layouts
│   └── store-layout/     # Main store layout with header
├── providers/            # Context providers
│   └── theme/            # Theme provider (dark mode)
├── router/               # React Router configuration
├── types/                # TypeScript type definitions
└── util/                 # Utility functions
    ├── fetcher.ts        # SWR fetcher function
    └── get-initial-theme.ts # Theme initialization
```

## Key Features

### Core Functionality
- **Product Catalog** - Browse products from FakeStore API
- **Product Details** - View individual product information
- **Shopping Cart** - Add/remove items with quantity management
- **Persistent Cart** - Cart state saved in LocalStorage (Zustand persist)
- **Categories** - Dynamic categories from API with custom images
- **Search & Filter** - Filter products by category

### UI/UX
- **Dark Mode** - Theme switcher with system preference detection
- **Responsive Design** - Mobile-first approach with Tailwind
- **Loading States** - Skeleton loaders for better UX
- **Error Handling** - User-friendly error messages
- **Auto-play Carousel** - Marketing banners with smooth transitions
- **Sidebar Navigation** - Mobile-friendly hamburger menu

### Technical Features
- **Type-Safe** - Full TypeScript implementation
- **SWR Caching** - Automatic data caching and revalidation
- **Context API** - Global theme state management
- **Custom Hooks** - useTheme for theme management
- **Clean Architecture** - Feature-based folder structure

## Development

### Creating a New Feature

1. Create folder in `src/features/my-feature/`
2. Structure:
```
   my-feature/
   ├── components/  # Feature-specific components
   ├── screens/     # Feature pages
   └── types/       # Feature type definitions (optional)
```

### State Management Pattern

#### Global State (Zustand)
Use for data shared across features:
```typescript
// src/common/store/my-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useMyStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (item) => set((state) => ({ items: [...state.items, item] })),
    }),
    { name: 'my-storage' }
  )
)
```

#### Local State (useState)
Use for component-specific state:
```typescript
const [open, setOpen] = useState(false)
```

### Data Fetching Pattern

Use SWR for API calls:
```typescript
import useSWR from 'swr'
import { fetcher } from '@/util/fetcher'

const { data, isLoading, error } = useSWR<Product[]>(
  'https://fakestoreapi.com/products',
  fetcher
)
```

## API Integration

### FakeStore API Endpoints

- **Products:** `https://fakestoreapi.com/products`
- **Single Product:** `https://fakestoreapi.com/products/{id}`
- **Categories:** `https://fakestoreapi.com/products/categories`
- **Filter by Category:** `https://fakestoreapi.com/products/category/{category}`

### Custom Configuration

Categories are enhanced with local configuration in `category-config.ts`:
```typescript
export const CATEGORY_CONFIG = {
  "electronics": {
    name: "Electrónica",
    image: "https://images.unsplash.com/...",
  },
  // ...
}
```

## Styling Guidelines

### Tailwind Classes
- Use utility-first approach
- Apply dark mode with `dark:` prefix
- Responsive breakpoints: `md:`, `lg:`

### Color Palette
- **Primary (Blue):** `bg-blue-600` / `dark:bg-blue-800`
- **Accent (Orange):** `bg-orange-500` / `dark:bg-orange-600`
- **Background:** `bg-white` / `dark:bg-slate-900`
- **Text:** `text-slate-900` / `dark:text-slate-100`

## Code Quality

- **ESLint** for linting
- **TypeScript** strict mode enabled
- **Clean Code** principles applied
- **Feature-based** architecture for scalability

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] User authentication
- [ ] Checkout process
- [ ] Order history
- [ ] Product reviews
- [ ] Wishlist functionality
- [ ] Advanced filtering
- [ ] Payment integration

## Resources

- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Zustand](https://zustand-demo.pmnd.rs)
- [SWR](https://swr.vercel.app)
- [TailwindCSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [FakeStore API](https://fakestoreapi.com)

## License

MIT License - Educational Project

## Author

Carlos Alberto Chavez Gomez - Frontend Developer Student

---
