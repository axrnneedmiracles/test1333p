
'use server';

import { getDailyCosmicInsight } from '@/ai/flows/daily-cosmic-insight';
import { z } from 'zod';

const zodiacSignSchema = z.object({
  zodiacSign: z.string().min(1, "Zodiac sign is required."),
});

export async function getDailyCosmicInsightAction(input: { zodiacSign: string }) {
  const validatedInput = zodiacSignSchema.safeParse(input);

  if (!validatedInput.success) {
    return { error: "Invalid input. Please provide a valid zodiac sign." };
  }

  try {
    const result = await getDailyCosmicInsight(validatedInput.data);
    return { insight: result.insight };
  } catch (error) {
    console.error("Error generating cosmic insight:", error);
    return { error: "Could not generate your cosmic insight at this time. The stars may be shy. Please try again later." };
  }
}
