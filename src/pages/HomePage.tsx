import React from 'react';
import { ProductCard } from '../components/ProductCard';
import { SearchAndFilter } from '../components/SearchAndFilter';
import { Pagination } from '../components/Pagination';
import { useProduct, usePaginatedProducts } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

export function HomePage() {
  const navigate = useNavigate();
  const { products, totalProducts } = usePaginatedProducts();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Danh sách sản phẩm</h1>
        <button
          onClick={() => navigate('/add')}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Thêm sản phẩm
        </button>
      </div>

      <SearchAndFilter />

      <div className="text-sm text-gray-600 mb-4">
        Tổng số sản phẩm: {totalProducts}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination />
    </div>
  );
}