import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [wishlistAlert, setWishlistAlert] = useState(null);

  useEffect(() => {
    if (user) {
      const storedWishlist = localStorage.getItem(`akara_wishlist_${user.id}`);
      if (storedWishlist) {
        setWishlistItems(JSON.parse(storedWishlist));
      } else {
        setWishlistItems([]);
      }
    } else {
      setWishlistItems([]);
    }
  }, [user]);

  const saveWishlist = (items) => {
    setWishlistItems(items);
    if (user) {
      localStorage.setItem(`akara_wishlist_${user.id}`, JSON.stringify(items));
    }
  };

  const toggleWishlist = (product) => {
    if (!user) {
      setWishlistAlert("Silakan login terlebih dahulu untuk menambah wishlist");
      return false;
    }

    const exists = wishlistItems.some(item => item.id === product.id);
    let newItems;
    if (exists) {
      newItems = wishlistItems.filter(item => item.id !== product.id);
    } else {
      newItems = [...wishlistItems, product];
    }
    saveWishlist(newItems);
    return true;
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const removeFromWishlist = (productId) => {
    const newItems = wishlistItems.filter(item => item.id !== productId);
    saveWishlist(newItems);
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      toggleWishlist,
      isInWishlist,
      removeFromWishlist,
      wishlistAlert,
      setWishlistAlert
    }}>
      {children}
    </WishlistContext.Provider>
  );
};
