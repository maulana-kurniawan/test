
import React from "react";

export const ProductList = ({ products, onProductClick, formatRupiah }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="card rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          onClick={() => onProductClick(product)}
        >
          <img
            src={product.image}
            alt={product.name}
            className="rounded-t-lg h-48 w-full object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">{formatRupiah(product.price)}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
