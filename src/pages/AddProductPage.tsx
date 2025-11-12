import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductForm } from '../components/ProductForm';
import { useProduct } from '../context/ProductContext';
import { ProductFormData } from '../types/product';

export function AddProductPage() {
  const navigate = useNavigate();
  const { dispatch } = useProduct();

  const handleSubmit = (data: ProductFormData) => {
    dispatch({ type: 'ADD_PRODUCT', payload: data });
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="mb-6 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        ← Quay lại
      </button>

      <h1 className="text-2xl font-bold mb-6">Thêm sản phẩm mới</h1>
      
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}