"use client";

import { useState } from "react";
import { ProductList } from "@/components/ProductList";
import { ProductDetail } from "@/components/ProductDetail";
import { ShoppingCart } from "@/components/ShoppingCart";
import { Button } from "@/components/ui/button";
import { ShoppingCartIcon } from "lucide-react";
import { Flower } from "lucide-react";

// Mock product data
const initialProducts = [
  {
    id: "1",
    name: "Lampu Meja Minimalis",
    price: 39.99,
    image: "https://picsum.photos/id/237/200/300",
    description: "Lampu meja modern dan ramping, cocok untuk semua ruang kerja.",
    stock: 5,
  },
  {
    id: "2",
    name: "Kursi Kantor Ergonomis",
    price: 129.00,
    image: "https://picsum.photos/id/238/200/300",
    description: "Dirancang untuk kenyamanan dan dukungan selama jam kerja panjang.",
    stock: 10,
  },
  {
    id: "3",
    name: "Combo Keyboard dan Mouse Nirkabel",
    price: 59.50,
    image: "https://picsum.photos/id/239/200/300",
    description: "Tingkatkan produktivitas Anda dengan combo nirkabel yang andal ini.",
    stock: 7,
  },
  {
    id: "4",
    name: "Tanaman",
    price: 20,
    image: "https://picsum.photos/id/240/200/300",
    description: "Tingkatkan produktivitas Anda dengan combo nirkabel yang andal ini.",
    stock: 3,
  },
  {
    id: "5",
    name: "Monitor",
    price: 300,
    image: "https://picsum.photos/id/241/200/300",
    description: "Tingkatkan produktivitas Anda dengan combo nirkabel yang andal ini.",
    stock: 2,
  },
];

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    if (product.stock > 0) {
      const existingProduct = cart.find((item) => item.id === product.id);
      if (existingProduct) {
        const updatedCart = cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
        setCart(updatedCart);
      } else {
        setCart([...cart, { ...product, quantity: 1 }]);
      }

      // Update stock
      const updatedProducts = products.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      );
      setProducts(updatedProducts);
    } else {
      alert("Produk ini sedang tidak tersedia.");
    }
  };

  const removeFromCart = (productId) => {
    const productToRemove = cart.find((item) => item.id === productId);
    if (productToRemove) {
      // Update stock
      const updatedProducts = products.map((p) =>
        p.id === productId ? { ...p, stock: p.stock + productToRemove.quantity } : p
      );
      setProducts(updatedProducts);
      setCart(cart.filter((product) => product.id !== productId));
    }
  };

  const increaseQuantity = (productId) => {
    const productToIncrease = products.find((p) => p.id === productId);
    if (productToIncrease && productToIncrease.stock > 0) {
      const updatedCart = cart.map((item) =>
        item.id === productId ? { ...item, quantity: (item.quantity || 0) + 1 } : item
      );
      setCart(updatedCart);

      // Update stock
      const updatedProducts = products.map((p) =>
        p.id === productId ? { ...p, stock: p.stock - 1 } : p
      );
      setProducts(updatedProducts);
    } else {
      alert("Stock tidak mencukupi.");
    }
  };

  const decreaseQuantity = (productId) => {
    const updatedCart = cart.map((item) =>
      item.id === productId ? { ...item, quantity: Math.max((item.quantity || 0) - 1, 0) } : item
    );
    setCart(updatedCart.filter(item => item.quantity > 0));

    const productToDecrease = cart.find((item) => item.id === productId);
    if (productToDecrease) {
      // Update stock
      const updatedProducts = products.map((p) =>
        p.id === productId ? { ...p, stock: p.stock + 1 } : p
      );
      setProducts(updatedProducts);
    }
  };


  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <div className="container mx-auto p-4">
      <header className="flex justify-between items-center mb-6 bg-primary text-primary-foreground p-4 rounded-md shadow-md">
       <div className="flex items-center">
          <Flower className="mr-2" />
          <h1 className="text-2xl font-bold">Toko IAM</h1>
        </div>
        <Button onClick={openCart} variant="outline" className="bg-background text-accent hover:bg-accent hover:text-background group">
          <ShoppingCartIcon className="mr-2 group-hover:text-background text-accent" />
          <span className="group-hover:text-background text-accent">Keranjang ({cart.reduce((acc, item) => acc + (item.quantity || 0), 0)})</span>
        </Button>
      </header>

      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          onAddToCart={addToCart}
          onBack={() => setSelectedProduct(null)}
          formatRupiah={formatRupiah}
          stock={products.find(p => p.id === selectedProduct.id)?.stock || 0} // Pass the stock to product detail
        />
      ) : (
        <ProductList
          products={products}
          onProductClick={(product) => setSelectedProduct(product)}
          formatRupiah={formatRupiah}
        />
      )}

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={closeCart}
        cartItems={cart}
        onRemoveFromCart={removeFromCart}
        formatRupiah={formatRupiah}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
      />
    </div>
  );
}
