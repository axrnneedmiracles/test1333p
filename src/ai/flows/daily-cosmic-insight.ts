'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate a personalized daily cosmic insight
 * based on a user's zodiac sign.
 *
 * - getDailyCosmicInsight - A function that fetches a personalized daily cosmic insight.
 * - DailyCosmicInsightInput - The input type for the getDailyCosmicInsight function.
 * - DailyCosmicInsightOutput - The return type for the getDailyCosmicInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyCosmicInsightInputSchema = z.object({
  zodiacSign: z.string().describe('The user\'s zodiac sign (e.g., "Aries", "Taurus", etc.).'),
});
export type DailyCosmicInsightInput = z.infer<typeof DailyCosmicInsightInputSchema>;

const DailyCosmicInsightOutputSchema = z.object({
  insight: z.string().describe('A personalized daily cosmic insight or horoscope based on the zodiac sign.'),
});
export type DailyCosmicInsightOutput = z.infer<typeof DailyCosmicInsightOutputSchema>;

export async function getDailyCosmicInsight(input: DailyCosmicInsightInput): Promise<DailyCosmicInsightOutput> {
  return dailyCosmicInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyCosmicInsightPrompt',
  input: {
    schema: DailyCosmicInsightInputSchema.extend({
      currentDate: z.string().describe('The current date in a human-readable format.'),
    }),
  },
  output: {schema: DailyCosmicInsightOutputSchema},
  prompt: `You are an ancient celestial guide. Provide a personalized daily cosmic insight for today, {{{currentDate}}}, focused on the zodiac sign: {{{zodiacSign}}}.
The insight should be encouraging, insightful, and relevant to their personality traits, element, and ruling planet. Make it about 2-3 sentences long.
It should feel magical and inspiring, using language appropriate for a celestial guide.`,
});

const dailyCosmicInsightFlow = ai.defineFlow(
  {
    name: 'dailyCosmicInsightFlow',
    inputSchema: DailyCosmicInsightInputSchema,
    outputSchema: DailyCosmicInsightOutputSchema,
  },
  async (input) => {
    const currentDate = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const {output} = await prompt({...input, currentDate});
    if (!output) {
      throw new Error('Failed to generate daily cosmic insight.');
    }
    return output;
  }
);
