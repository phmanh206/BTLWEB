import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state } = useProduct();
  
  const product = state.products.find(p => p.id === Number(id));

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Không tìm thấy sản phẩm</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="mb-6 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        ← Quay lại
      </button>

      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-4">{product.ten}</h1>
        
        <div className="space-y-4">
          <div>
            <span className="font-semibold">Danh mục:</span> {product.danhMuc}
          </div>
          
          <div>
            <span className="font-semibold">Giá:</span> {product.gia.toLocaleString('vi-VN')} đ
          </div>
          
          <div>
            <span className="font-semibold">Số lượng:</span> {product.soLuong}
          </div>
          
          <div>
            <span className="font-semibold">Mô tả:</span>
            <p className="mt-2">{product.moTa}</p>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => navigate(`/edit/${product.id}`)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Sửa
          </button>
          
          <button
            onClick={() => {
              if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
                navigate('/');
              }
            }}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}