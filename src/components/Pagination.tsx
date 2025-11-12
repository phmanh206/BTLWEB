import React from 'react';
import { useProduct, useFilteredProducts } from '../context/ProductContext';

export function Pagination() {
  const { state, dispatch } = useProduct();
  const { totalPages } = usePaginatedProducts();

  return (
    <div className="flex justify-center gap-2 mt-6">
      <button
        onClick={() => dispatch({ type: 'SET_PAGE', payload: state.currentPage - 1 })}
        disabled={state.currentPage === 1}
        className="px-4 py-2 border rounded disabled:opacity-50"
      >
        Previous
      </button>

      <span className="px-4 py-2">
        Trang {state.currentPage} / {totalPages}
      </span>

      <button
        onClick={() => dispatch({ type: 'SET_PAGE', payload: state.currentPage + 1 })}
        disabled={state.currentPage === totalPages}
        className="px-4 py-2 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

function usePaginatedProducts() {
  const { state } = useProduct();
  const filteredProducts = useFilteredProducts();
  const ITEMS_PER_PAGE = 6;
  
  return {
    totalPages: Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  };
}