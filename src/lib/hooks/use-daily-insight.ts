'use client';

import { useState, useEffect, useCallback } from 'react';

const INSIGHT_KEY = 'astroGlow_dailyInsight';

type StoredInsight = {
    date: string;
    sign: string;
    text: string;
};

export function useDailyInsight(sign: string | null) {
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!sign) {
      setIsLoading(false);
      return;
    }

    // This code should only run on the client
    let storedValue: string | null = null;
    try {
        storedValue = localStorage.getItem(INSIGHT_KEY);
        if (storedValue) {
            const parsed: StoredInsight = JSON.parse(storedValue);
            if (parsed.date === today && parsed.sign === sign) {
                setInsight(parsed.text);
            }
        }
    } catch (error) {
        console.error("Failed to read daily insight from localStorage", error);
    } finally {
        setIsLoading(false);
    }
  }, [sign, today]);

  const saveInsight = useCallback((text: string) => {
    if (!sign) return;
    const newInsight: StoredInsight = { date: today, sign, text };
    try {
      localStorage.setItem(INSIGHT_KEY, JSON.stringify(newInsight));
      setInsight(text);
    } catch (error) {
        console.error("Failed to save daily insight to localStorage", error);
    }
  }, [sign, today]);

  return { insight, saveInsight, isLoading };
}
