import { useEffect, useState } from "react";
import type { ZodType } from "zod";

export function useLocalStorage<T>(
  key: string,
  value: T,
  validator: ZodType<T>,
) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = localStorage.getItem(key);

    if (!item) {
      return value;
    }

    try {
      const parsedItem = JSON.parse(item);

      const result = validator.safeParse(parsedItem);

      if (result.success) {
        return result.data;
      }

      return value;
    } catch {
      return value;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(storedValue));
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}
