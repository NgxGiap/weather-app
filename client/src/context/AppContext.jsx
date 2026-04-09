import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

const STORAGE_KEY_FAVS = 'skye_favourites';
const STORAGE_KEY_UNIT = 'skye_unit';

export function AppProvider({ children }) {
  const [unit, setUnit] = useState(() => localStorage.getItem(STORAGE_KEY_UNIT) || 'C');
  const [favourites, setFavourites] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY_FAVS)) || []; }
    catch { return []; }
  });

  // Persist
  useEffect(() => { localStorage.setItem(STORAGE_KEY_UNIT, unit); }, [unit]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(favourites)); }, [favourites]);

  const toggleUnit = () => setUnit(u => u === 'C' ? 'F' : 'C');

  const addFavourite = (city) => {
    if (!city || favourites.find(f => f.name.toLowerCase() === city.name.toLowerCase())) return;
    setFavourites(prev => [city, ...prev].slice(0, 8)); // max 8
  };

  const removeFavourite = (name) => {
    setFavourites(prev => prev.filter(f => f.name !== name));
  };

  const isFavourite = (name) => !!favourites.find(f => f.name === name);

  return (
    <AppContext.Provider value={{ unit, toggleUnit, favourites, addFavourite, removeFavourite, isFavourite }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);