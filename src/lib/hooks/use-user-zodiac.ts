'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { type ZodiacSign, zodiacSigns } from '@/lib/zodiac';

const ZODIAC_SIGN_KEY = 'astroGlow_zodiacSign';

export function useUserZodiac() {
  const [signName, setSignName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This effect runs only on the client after hydration
    let storedSign: string | null = null;
    try {
        storedSign = localStorage.getItem(ZODIAC_SIGN_KEY);
        if (storedSign) {
            setSignName(storedSign);
        }
    } catch (error) {
        console.error("Failed to read from localStorage", error);
    }
    setIsLoading(false);
  }, []);

  const setZodiacSign = useCallback((newSignName: string | null) => {
    setSignName(newSignName);
    try {
      if (newSignName) {
        localStorage.setItem(ZODIAC_SIGN_KEY, newSignName);
      } else {
        localStorage.removeItem(ZODIAC_SIGN_KEY);
      }
    } catch (error) {
        console.error("Failed to write to localStorage", error);
    }
  }, []);

  const userSign = useMemo(() => {
    if (!signName) return null;
    return zodiacSigns.find(s => s.name === signName) ?? null;
  }, [signName]);

  return { userSign, setZodiacSign, isLoading };
}
