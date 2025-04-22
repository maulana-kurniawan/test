import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";

export const ShoppingCart = ({ isOpen, onClose, cartItems, onRemoveFromCart, formatRupiah, increaseQuantity, decreaseQuantity }) => {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * (item.quantity || 1), 0);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Keranjang Belanja</DialogTitle>
          <DialogDescription>
            Tinjau dan kelola barang Anda.
          </DialogDescription>
        </DialogHeader>
        {cartItems.length === 0 ? (
          <p>Keranjang Anda kosong.</p>
        ) : (
          <>
            <ul>
              {cartItems.map((item) => (
                <li key={item.id} className="flex justify-between items-center py-2">
                  <div>
                    <span>{item.name}</span>
                    <div className="text-sm text-muted-foreground">
                      Kuantitas: {item.quantity || 1}
                    </div>
                     <div className="text-xs text-gray-500">
                      Harga Asli: {formatRupiah(item.price)}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="icon" onClick={() => decreaseQuantity(item.id)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                     <Button variant="destructive" size="sm" onClick={() => onRemoveFromCart(item.id)}>
                      <Trash2 />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => increaseQuantity(item.id)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 font-semibold">
              Total: {formatRupiah(calculateTotal())}
            </div>
            <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/80">Checkout</Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
