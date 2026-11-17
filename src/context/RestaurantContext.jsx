import { createContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage';

const RestaurantContext = createContext();

export const RestaurantProvider = ({ children }) => {
  const [cart, setCart] = useState(() => storage.get('cart', []));
  const [favorites, setFavorites] = useState(() => storage.get('favorites', []));
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    storage.set('cart', cart);
  }, [cart]);

  useEffect(() => {
    storage.set('favorites', favorites);
  }, [favorites]);

  const addToCart = (dish) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === dish.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...dish, quantity: 1 }];
    });
  };

  const removeFromCart = (dishId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== dishId));
  };

  const updateQuantity = (dishId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(dishId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === dishId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const toggleFavorite = (dishId) => {
    setFavorites((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId]
    );
  };

  const isFavorite = (dishId) => favorites.includes(dishId);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    favorites,
    toggleFavorite,
    isFavorite,
    isCartOpen,
    setIsCartOpen
  };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
};

export default RestaurantContext;
