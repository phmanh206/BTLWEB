import React from 'react';
import { Product } from '../types/product';
import { useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { dispatch } = useProduct();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/edit/${product.id}`);
  };

  return (
    <div 
      onClick={() => navigate(`/products/${product.id}`)}
      className="border p-4 rounded-lg cursor-pointer hover:shadow-lg transition"
    >
      <h3 className="text-lg font-bold mb-2">{product.ten}</h3>
      <div className="text-sm text-gray-600 mb-2">
        <p>Danh mục: {product.danhMuc}</p>
        <p>Giá: {product.gia.toLocaleString('vi-VN')} đ</p>
        <p>Số lượng: {product.soLuong}</p>
      </div>
      <div className="flex gap-2 mt-4">
        <button
          onClick={handleEdit}
          className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Sửa
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Xóa
        </button>
      </div>
    </div>
  );
}