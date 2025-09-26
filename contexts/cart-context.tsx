"use client";
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { apiClient } from "@/lib/api-client";
import type { CartItem } from "@/lib/server";
import { useAuth } from "@/contexts/auth-context";
import { showCartSuccessToast, showCartErrorToast, showAuthRequiredToast } from "@/lib/toast-helpers";

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => void;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated, showLoginModal } = useAuth();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + (item?.product?.price || 0) * item.quantity, 0);
  const deliveryFee = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + deliveryFee;

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.getCart();
      if (response.success && response.data) {
        setItems(response.data);
      } else {
        console.error("Failed to load cart:", response.message);
        setItems([]);
      }
    } catch (error) {
      console.error("Cart loading error:", error);
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (productId: string, quantity = 1) => {
    if (!isAuthenticated) {
      showAuthRequiredToast();
      showLoginModal();
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.addToCart(productId, quantity);
      if (response.success) {
        // Fetch the updated cart to get the full CartItem structure
        await refreshCart();
        // Fetch product details for the toast message
        const productResponse = await apiClient.getProduct(productId);
        if (productResponse.success && productResponse.data) {
          showCartSuccessToast(productResponse.data.name);
        } else {
          showCartSuccessToast("Item");
        }
      } else {
        showCartErrorToast(response.message);
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      showCartErrorToast("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!isAuthenticated) {
      showAuthRequiredToast();
      return;
    }

    if (quantity <= 0) {
      await removeFromCart(itemId);
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.updateCartItem(itemId, quantity);
      if (response.success) {
        setItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, quantity } : item)));
      } else {
        showCartErrorToast(response.message);
      }
    } catch (error) {
      console.error("Update cart error:", error);
      showCartErrorToast("Failed to update item quantity.");
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (itemId: string) => {
    if (!isAuthenticated) {
      showAuthRequiredToast();
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiClient.removeFromCart(itemId);
      if (response.success) {
        setItems((prev) => prev.filter((item) => item.id !== itemId));
      } else {
        showCartErrorToast(response.message);
      }
    } catch (error) {
      console.error("Remove from cart error:", error);
      showCartErrorToast("Failed to remove item from cart.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    setItems([]);
  };

  const value: CartContextType = {
    items,
    isLoading,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    refreshCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}