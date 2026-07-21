import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const savedValue = localStorage.getItem(key);

    if (savedValue) {
      return JSON.parse(savedValue);
    }

    return initialValue;
  });

  
  useEffect(() => {
    const savedValue = localStorage.getItem(key);

    if (savedValue) {
      setValue(JSON.parse(savedValue));
    } else {
      setValue([]);
    }
  }, [key]); 


  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}