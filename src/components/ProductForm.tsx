import React from 'react';
import { ProductFormData, ProductCategory } from '../types/product';

interface ProductFormProps {
  initialData?: ProductFormData;
  onSubmit: (data: ProductFormData) => void;
}

const categories: ProductCategory[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export function ProductForm({ initialData, onSubmit }: ProductFormProps) {
  const [formData, setFormData] = React.useState<ProductFormData>({
    ten: '',
    danhMuc: 'Khác',
    gia: 0,
    soLuong: 0,
    moTa: '',
    ...initialData
  });

  const [errors, setErrors] = React.useState<Partial<Record<keyof ProductFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProductFormData, string>> = {};

    if (formData.ten.length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }

    if (formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }

    if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
      <div>
        <label className="block mb-1">Tên sản phẩm *</label>
        <input
          type="text"
          value={formData.ten}
          onChange={e => setFormData({ ...formData, ten: e.target.value })}
          className="w-full p-2 border rounded"
        />
        {errors.ten && <p className="text-red-500 text-sm mt-1">{errors.ten}</p>}
      </div>

      <div>
        <label className="block mb-1">Danh mục *</label>
        <select
          value={formData.danhMuc}
          onChange={e => setFormData({ ...formData, danhMuc: e.target.value as ProductCategory })}
          className="w-full p-2 border rounded"
        >
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-1">Giá *</label>
        <input
          type="number"
          value={formData.gia}
          onChange={e => setFormData({ ...formData, gia: Number(e.target.value) })}
          className="w-full p-2 border rounded"
        />
        {errors.gia && <p className="text-red-500 text-sm mt-1">{errors.gia}</p>}
      </div>

      <div>
        <label className="block mb-1">Số lượng *</label>
        <input
          type="number"
          value={formData.soLuong}
          onChange={e => setFormData({ ...formData, soLuong: Number(e.target.value) })}
          className="w-full p-2 border rounded"
        />
        {errors.soLuong && <p className="text-red-500 text-sm mt-1">{errors.soLuong}</p>}
      </div>

      <div>
        <label className="block mb-1">Mô tả</label>
        <textarea
          value={formData.moTa}
          onChange={e => setFormData({ ...formData, moTa: e.target.value })}
          className="w-full p-2 border rounded"
          rows={4}
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        {initialData ? 'Cập nhật' : 'Thêm'} sản phẩm
      </button>
    </form>
  );
}