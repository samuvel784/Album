import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { getFavorites, toggleFavorite } from '../storage/store';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getFavorites()
      .then(setFavorites)
      .finally(() => setReady(true));
  }, []);

  const toggle = useCallback(async (studentId) => {
    const { favorites: next, added } = await toggleFavorite(studentId);
    setFavorites(next);
    return added;
  }, []);

  const isFavorite = useCallback(
    (studentId) => favorites.includes(Number(studentId)),
    [favorites]
  );

  return (
    <FavoritesContext.Provider value={{ favorites, ready, toggle, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
