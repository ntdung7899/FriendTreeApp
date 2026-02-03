import { useState } from 'react';

/**
 * Custom hook for toggle state management
 * @param initialValue - Initial toggle state (default: false)
 * @returns [value, toggle, setValue]
 */
export const useToggle = (initialValue: boolean = false): [boolean, () => void, (value: boolean) => void] => {
  const [value, setValue] = useState<boolean>(initialValue);

  const toggle = () => {
    setValue((prev) => !prev);
  };

  return [value, toggle, setValue];
};
