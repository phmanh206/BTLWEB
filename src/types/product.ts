export type ProductCategory = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

export interface Product {
  id: number;
  ten: string;
  danhMuc: ProductCategory;
  gia: number;
  soLuong: number;
  moTa: string;
}

export type ProductFormData = Omit<Product, 'id'>;

export interface ProductContextState {
  products: Product[];
  currentPage: number;
  searchTerm: string;
  categoryFilter: ProductCategory | 'all';
  priceRange: {
    min: number | null;
    max: number | null;
  };
}

export type ProductAction =
  | { type: 'ADD_PRODUCT'; payload: ProductFormData }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number }
  | { type: 'SET_PAGE'; payload: number }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_CATEGORY_FILTER'; payload: ProductCategory | 'all' }
  | { type: 'SET_PRICE_RANGE'; payload: { min: number | null; max: number | null } };