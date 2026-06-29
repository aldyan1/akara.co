import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  const [alertMessage, setAlertMessage] = useState(null);

  // Load cart from localStorage on user change
  useEffect(() => {
    if (user) {
      const storedCart = localStorage.getItem(`akara_cart_${user.id}`);
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      } else {
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
  }, [user]);

  // Save cart to localStorage
  const saveCart = (items) => {
    setCartItems(items);
    if (user) {
      localStorage.setItem(`akara_cart_${user.id}`, JSON.stringify(items));
    }
  };

  const addToCart = (product, quantity = 1) => {
    if (!user) {
      setAlertMessage("Silakan login terlebih dahulu untuk melanjutkan pembelian");
      return false;
    }

    const existingItemIndex = cartItems.findIndex(item => item.product.id === product.id);
    let newItems = [...cartItems];

    if (existingItemIndex > -1) {
      newItems[existingItemIndex].quantity += quantity;
    } else {
      newItems.push({ product, quantity });
    }

    saveCart(newItems);
    return true;
  };

  const removeFromCart = (productId) => {
    const newItems = cartItems.filter(item => item.product.id !== productId);
    saveCart(newItems);
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const newItems = cartItems.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(newItems);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartSubtotal = cartItems.reduce((acc, item) => {
    const price = item.product.promo_price || item.product.price;
    return acc + (price * item.quantity);
  }, 0);

  const shippingCost = 0; // Gratis Ongkir Seluruh Indonesia

  const cartTotal = cartSubtotal + shippingCost;

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      cartSubtotal, 
      shippingCost, 
      cartTotal,
      totalItemsCount,
      alertMessage,
      setAlertMessage
    }}>
      {children}
    </CartContext.Provider>
  );
};
