import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: number;
  name: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
  sku: string;
  brand: string;
  specifications: Record<string, string>;
}

interface ProductsState {
  items: Product[];
  filteredItems: Product[];
  currentProduct: Product | null;
  categories: string[];
  searchQuery: string;
  selectedCategory: string;
  priceRange: [number, number];
  sortBy: 'name' | 'price' | 'rating' | 'newest';
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  filteredItems: [],
  currentProduct: null,
  categories: [
    'Restaurant Equipment',
    'Refrigeration',
    'Smallwares',
    'Food & Beverage',
    'Tabletop',
    'Disposables',
    'Furniture',
    'Storage & Transport'
  ],
  searchQuery: '',
  selectedCategory: '',
  priceRange: [0, 1000],
  sortBy: 'name',
  loading: false,
  error: null,
};

// Mock data for products
const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Choice Clear PET Customizable Plastic Cold Cup - 16 oz. - 1,000/Case',
    price: '$54.99',
    rating: 5,
    reviewCount: 234,
    image: '🥤',
    category: 'Disposables',
    description: 'High-quality clear plastic cups perfect for cold beverages.',
    inStock: true,
    sku: 'CHOICE-CUP-16',
    brand: 'Choice',
    specifications: {
      'Capacity': '16 oz',
      'Material': 'PET Plastic',
      'Quantity': '1,000/Case',
      'Color': 'Clear'
    }
  },
  {
    id: 2,
    name: 'Noble Products Powder-Free Disposable Vinyl Gloves for Foodservice - 1,000/Case',
    price: '$25.99',
    rating: 5,
    reviewCount: 456,
    image: '🧤',
    category: 'Smallwares',
    description: 'Powder-free vinyl gloves ideal for food handling and preparation.',
    inStock: true,
    sku: 'NOBLE-GLOVES-1000',
    brand: 'Noble Products',
    specifications: {
      'Material': 'Vinyl',
      'Quantity': '1,000/Case',
      'Type': 'Powder-Free',
      'Use': 'Foodservice'
    }
  },
  {
    id: 3,
    name: 'EcoChoice 9" x 9" x 3" Compostable No PFAS Added White Plant Fiber 1 Compartment Take-Out Box - 200/Case',
    price: '$51.49',
    rating: 5,
    reviewCount: 189,
    image: '📦',
    category: 'Disposables',
    description: 'Eco-friendly compostable take-out boxes made from plant fiber.',
    inStock: true,
    sku: 'ECO-BOX-9X9',
    brand: 'EcoChoice',
    specifications: {
      'Dimensions': '9" x 9" x 3"',
      'Material': 'Plant Fiber',
      'Quantity': '200/Case',
      'Compartments': '1'
    }
  },
  {
    id: 4,
    name: 'Lotus Biscoff Creamy Cookie Butter Spread Pail 17.64 lb.',
    price: '$104.49',
    rating: 5,
    reviewCount: 89,
    image: '🍯',
    category: 'Food & Beverage',
    description: 'Delicious creamy cookie butter spread perfect for desserts and baking.',
    inStock: true,
    sku: 'LOTUS-BUTTER-17LB',
    brand: 'Lotus',
    specifications: {
      'Weight': '17.64 lb',
      'Type': 'Creamy',
      'Flavor': 'Cookie Butter',
      'Packaging': 'Pail'
    }
  },
  {
    id: 5,
    name: 'Avantco A-49R-HC 54" Solid Door Reach-In Refrigerator',
    price: '$1,949.00',
    rating: 4,
    reviewCount: 67,
    image: '❄️',
    category: 'Refrigeration',
    description: 'Commercial reach-in refrigerator with solid door and high capacity.',
    inStock: true,
    sku: 'AVANTCO-A49R-HC',
    brand: 'Avantco',
    specifications: {
      'Width': '54"',
      'Type': 'Reach-In',
      'Door': 'Solid',
      'Capacity': 'High'
    }
  },
  {
    id: 6,
    name: 'Cooking Performance Group FGC-200-NK Double Deck Convection Oven',
    price: '$4,749.00',
    rating: 5,
    reviewCount: 23,
    image: '🔥',
    category: 'Restaurant Equipment',
    description: 'Professional double deck convection oven for high-volume cooking.',
    inStock: true,
    sku: 'CPG-FGC-200-NK',
    brand: 'Cooking Performance Group',
    specifications: {
      'Type': 'Double Deck',
      'Fuel': 'Natural Gas',
      'BTU': '108,000',
      'Style': 'Convection'
    }
  }
];

// Async thunk to simulate fetching products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return mockProducts;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      productsSlice.caseReducers.filterProducts(state);
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
      productsSlice.caseReducers.filterProducts(state);
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.priceRange = action.payload;
      productsSlice.caseReducers.filterProducts(state);
    },
    setSortBy: (state, action: PayloadAction<'name' | 'price' | 'rating' | 'newest'>) => {
      state.sortBy = action.payload;
      productsSlice.caseReducers.sortProducts(state);
    },
    setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
      state.currentProduct = action.payload;
    },
    filterProducts: (state) => {
      let filtered = state.items;

      // Filter by search query
      if (state.searchQuery) {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(state.searchQuery.toLowerCase())
        );
      }

      // Filter by category
      if (state.selectedCategory) {
        filtered = filtered.filter(product =>
          product.category === state.selectedCategory
        );
      }

      // Filter by price range
      filtered = filtered.filter(product => {
        const price = parseFloat(product.price.replace(/[$,]/g, ''));
        return price >= state.priceRange[0] && price <= state.priceRange[1];
      });

      state.filteredItems = filtered;
      productsSlice.caseReducers.sortProducts(state);
    },
    sortProducts: (state) => {
      state.filteredItems.sort((a, b) => {
        switch (state.sortBy) {
          case 'name':
            return a.name.localeCompare(b.name);
          case 'price':
            const priceA = parseFloat(a.price.replace(/[$,]/g, ''));
            const priceB = parseFloat(b.price.replace(/[$,]/g, ''));
            return priceA - priceB;
          case 'rating':
            return b.rating - a.rating;
          case 'newest':
            return b.id - a.id;
          default:
            return 0;
        }
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setPriceRange,
  setSortBy,
  setCurrentProduct,
  filterProducts,
  sortProducts,
} = productsSlice.actions;

export default productsSlice.reducer;

