import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductForm } from '../components/ProductForm';
import { useProduct } from '../context/ProductContext';
import { ProductFormData } from '../types/product';

export function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, dispatch } = useProduct();
  
  const product = state.products.find(p => p.id === Number(id));

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Không tìm thấy sản phẩm</div>;
  }

  const handleSubmit = (data: ProductFormData) => {
    dispatch({ 
      type: 'UPDATE_PRODUCT', 
      payload: { ...data, id: product.id }
    });
    navigate('/');
  };

  const initialData: ProductFormData = {
    ten: product.ten,
    danhMuc: product.danhMuc,
    gia: product.gia,
    soLuong: product.soLuong,
    moTa: product.moTa
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="mb-6 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        ← Quay lại
      </button>

      <h1 className="text-2xl font-bold mb-6">Chỉnh sửa sản phẩm</h1>
      
      <ProductForm 
        initialData={initialData}
        onSubmit={handleSubmit}
      />
    </div>
  );
}