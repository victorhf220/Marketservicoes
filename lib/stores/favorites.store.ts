"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface Favorite {
  id: string;
  // You can add more properties to the favorite item if needed
}

interface FavoritesState {
  favorites: Favorite[];
  add: (favorite: Favorite) => void;
  remove: (favoriteId: string) => void;
  toggle: (favorite: Favorite) => void;
  isFavorite: (favoriteId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      add: (favorite) =>
        set((state) => ({
          favorites: [...state.favorites, favorite],
        })),
      remove: (favoriteId) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== favoriteId),
        })),
      toggle: (favorite) => {
        const isFavorite = get().isFavorite(favorite.id);
        if (isFavorite) {
          get().remove(favorite.id);
        } else {
          get().add(favorite);
        }
      },
      isFavorite: (favoriteId) => {
        return get().favorites.some((f) => f.id === favoriteId);
      },
    }),
    {
      name: "favorites-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
