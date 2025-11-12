import React, { createContext, useContext, useReducer } from 'react';
import { Product, ProductContextState, ProductAction, ProductFormData } from '../types/product';
import { initialProducts } from '../data/initialProducts';

const initialState: ProductContextState = {
  products: initialProducts,
  currentPage: 1,
  searchTerm: '',
  categoryFilter: 'all',
  priceRange: {
    min: null,
    max: null
  }
};

function productReducer(state: ProductContextState, action: ProductAction): ProductContextState {
  switch (action.type) {
    case 'ADD_PRODUCT':
      const newProduct: Product = {
        ...action.payload,
        id: Math.max(0, ...state.products.map(p => p.id)) + 1
      };
      return {
        ...state,
        products: [...state.products, newProduct]
      };

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        )
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload)
      };

    case 'SET_PAGE':
      return {
        ...state,
        currentPage: action.payload
      };

    case 'SET_SEARCH':
      return {
        ...state,
        searchTerm: action.payload,
        currentPage: 1
      };

    case 'SET_CATEGORY_FILTER':
      return {
        ...state,
        categoryFilter: action.payload,
        currentPage: 1
      };

    case 'SET_PRICE_RANGE':
      return {
        ...state,
        priceRange: action.payload,
        currentPage: 1
      };

    default:
      return state;
  }
}

const ProductContext = createContext<{
  state: ProductContextState;
  dispatch: React.Dispatch<ProductAction>;
} | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
}

export function useFilteredProducts() {
  const { state } = useProduct();
  const { products, searchTerm, categoryFilter, priceRange } = state;

  return products.filter(product => {
    const matchesSearch = product.ten.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.danhMuc === categoryFilter;
    const matchesPriceRange = 
      (!priceRange.min || product.gia >= priceRange.min) &&
      (!priceRange.max || product.gia <= priceRange.max);

    return matchesSearch && matchesCategory && matchesPriceRange;
  });
}

export function usePaginatedProducts() {
  const { state } = useProduct();
  const filteredProducts = useFilteredProducts();
  const ITEMS_PER_PAGE = 6;
  
  const startIndex = (state.currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  
  return {
    products: filteredProducts.slice(startIndex, endIndex),
    totalProducts: filteredProducts.length,
    totalPages: Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  };
}