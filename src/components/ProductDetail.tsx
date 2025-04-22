import React from "react";
import { Button } from "@/components/ui/button";

export const ProductDetail = ({ product, onAddToCart, onBack, formatRupiah, stock }) => {
  return (
    <div className="card rounded-lg shadow-md p-6">
      <Button onClick={onBack} variant="secondary" className="mb-4">
        Kembali ke Produk
      </Button>
      <div className="flex flex-col md:flex-row">
        <img
          src={product.image}
          alt={product.name}
          className="rounded-lg h-64 w-full md:w-1/2 object-cover mr-6"
        />
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4">{formatRupiah(product.price)}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-gray-700 mb-4">Stok Tersedia: {stock}</p> {/* Display stock */}
          <Button onClick={() => onAddToCart(product)} className="mt-4 bg-primary text-primary-foreground hover:bg-primary/80" disabled={stock === 0}>
            Tambahkan ke Keranjang
          </Button>
        </div>
      </div>
    </div>
  );
};
