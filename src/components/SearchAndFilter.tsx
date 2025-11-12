import React from 'react';
import { useProduct } from '../context/ProductContext';
import { ProductCategory } from '../types/product';

const categories: ProductCategory[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export function SearchAndFilter() {
  const { state, dispatch } = useProduct();

  return (
    <div className="space-y-4 mb-6">
      <div>
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          value={state.searchTerm}
          onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="flex gap-4">
        <select
          value={state.categoryFilter}
          onChange={(e) => dispatch({ 
            type: 'SET_CATEGORY_FILTER', 
            payload: e.target.value as ProductCategory | 'all'
          })}
          className="p-2 border rounded"
        >
          <option value="all">Tất cả danh mục</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Giá tối thiểu"
          value={state.priceRange.min || ''}
          onChange={(e) => dispatch({
            type: 'SET_PRICE_RANGE',
            payload: {
              ...state.priceRange,
              min: e.target.value ? Number(e.target.value) : null
            }
          })}
          className="p-2 border rounded w-32"
        />

        <input
          type="number"
          placeholder="Giá tối đa"
          value={state.priceRange.max || ''}
          onChange={(e) => dispatch({
            type: 'SET_PRICE_RANGE',
            payload: {
              ...state.priceRange,
              max: e.target.value ? Number(e.target.value) : null
            }
          })}
          className="p-2 border rounded w-32"
        />
      </div>
    </div>
  );
}