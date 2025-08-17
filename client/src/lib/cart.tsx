import { createContext, useContext, useState, ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "./queryClient";
import { type CartItem, type InsertCartItem } from "@shared/schema";
import { useToast } from "../hooks/use-toast";

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  toggleCart: () => void;
  addItem: (item: InsertCartItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }): JSX.Element {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const addToCartMutation = useMutation({
    mutationFn: async (item: InsertCartItem) => {
      return apiRequest("POST", "/api/cart", item);
    },
    onSuccess: (response) => {
      const newItem = response as unknown as CartItem;
      setItems(prev => {
        const existingItem = prev.find(item => item.productId === newItem.productId);
        if (existingItem) {
          return prev.map(item =>
            item.id === existingItem.id
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item
          );
        }
        return [...prev, newItem];
      });
      toast({
        title: "Added to cart",
        description: "Item has been added to your cart.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add item to cart.",
        variant: "destructive",
      });
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: string; quantity: number }) => {
      return apiRequest("PUT", `/api/cart/${id}`, { quantity });
    },
    onSuccess: (_, variables) => {
      setItems(prev =>
        prev.map(item =>
          item.id === variables.id
            ? { ...item, quantity: variables.quantity }
            : item
        )
      );
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/cart/${id}`);
    },
    onSuccess: (_, id) => {
      setItems(prev => prev.filter(item => item.id !== id));
    },
  });

  const toggleCart = () => setIsOpen(prev => !prev);

  const addItem = (item: InsertCartItem) => {
    addToCartMutation.mutate(item);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    updateCartMutation.mutate({ id, quantity });
  };

  const removeItem = (id: string) => {
    removeFromCartMutation.mutate(id);
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        toggleCart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}