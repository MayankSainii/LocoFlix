import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppContext } from './AppContext.js';
import { STORAGE_KEYS, readArray, readTheme } from '../utils/storage.js';

export function AppProvider({ children }) {
  const [myList, setMyList] = useState(() => readArray(STORAGE_KEYS.myList));
  const myListRef = useRef(myList);
  const [theme, setTheme] = useState(() => readTheme());

  useEffect(() => {
    myListRef.current = myList;
  }, [myList]);

  const addMovie = useCallback((title) => {
    if (myListRef.current.includes(title)) return false;
    const nextList = [...myListRef.current, title];
    myListRef.current = nextList;
    setMyList(nextList);
    return true;
  }, []);

  const removeMovie = useCallback((title) => {
    const nextList = myListRef.current.filter((movie) => movie !== title);
    myListRef.current = nextList;
    setMyList(nextList);
  }, []);

  const value = useMemo(
    () => ({ myList, addMovie, removeMovie, theme, setTheme }),
    [myList, addMovie, removeMovie, theme],
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.myList, JSON.stringify(myList));
    } catch {
      // The watch list remains available in React state if browser storage is blocked.
    }
  }, [myList]);

  useEffect(() => {
    document.body.classList.toggle('light-theme', theme === 'light');
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // The selected theme still applies for the current session.
    }
  }, [theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
