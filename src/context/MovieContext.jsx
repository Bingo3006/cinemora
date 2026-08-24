import { createContext, useEffect, useState } from "react";
export const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    const savedFavourites = localStorage.getItem("favourites");
     if (!savedFavourites) {
      return [];
    }

    try {
      return JSON.parse(savedFavourites);
    } catch (error) {
      console.error("Failed to load favourites:", error);
      return [];
    }
  });
   useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);
  return (
    <MovieContext.Provider value={{ favourites, setFavourites }}>
      {children}
    </MovieContext.Provider>
  );
}