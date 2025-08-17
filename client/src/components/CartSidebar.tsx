import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../lib/cart";
import { useQuery } from "@tanstack/react-query";
import { type Product } from "@shared/schema";

export default function CartSidebar() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem } = useCart();
  
  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const cartProducts = items.map(item => {
    const product = products?.find(p => p.id === item.productId);
    return { ...item, product };
  }).filter(item => item.product);

  const total = cartProducts.reduce((sum, item) => {
    if (item.product) {
      return sum + (parseFloat(item.product.price) * item.quantity);
    }
    return sum;
  }, 0);

  return (
    <Sheet open={isOpen} onOpenChange={toggleCart}>
      <SheetContent className="w-96 sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-forest">Shopping Cart</SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto py-6">
            {cartProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartProducts.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 pb-4 border-b">
                    <img 
                      src={item.product!.image} 
                      alt={item.product!.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-forest">{item.product!.name}</h3>
                      {item.product!.capacity && (
                        <p className="text-gray-500 text-sm">{item.product!.capacity}</p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-adventure-orange font-semibold">
                          ${item.product!.price}
                        </span>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="min-w-[2rem] text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8 text-red-500 hover:text-red-700"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {cartProducts.length > 0 && (
            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold text-forest">Total:</span>
                <span className="text-2xl font-bold text-adventure-orange">
                  ${total.toFixed(2)}
                </span>
              </div>
              <Button 
                variant="forest" 
                className="w-full mb-3"
                onClick={() => {
                  // TODO: Implement checkout
                  alert("Checkout functionality coming soon!");
                }}
              >
                Checkout
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-forest text-forest hover:bg-forest hover:text-white"
                onClick={toggleCart}
              >
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
