'use client';

import { useUserZodiac } from '@/lib/hooks/use-user-zodiac';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import DailyInsightCard from '@/components/zodiac/DailyInsightCard';
import { Button } from '@/components/ui/button';

export default function DailyInsightPage() {
  const { userSign, isLoading } = useUserZodiac();

  if (isLoading) {
    return (
      <div className="flex-grow flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!userSign) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-headline">Please set your sign first</h1>
        <p className="mt-4 text-muted-foreground max-w-md">
          To receive your personalized cosmic insight, we first need to know your zodiac sign. Please return to the dashboard to set your birth date.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">Go to Dashboard</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center pt-10">
       <h1 className="text-5xl md:text-6xl font-headline text-center">Your Daily Cosmic Insight</h1>
       <p className="mt-2 text-lg text-muted-foreground text-center">Tap the card to see what the stars have aligned for you today.</p>
      <div className="w-full max-w-md h-[30rem] [perspective:1000px] mt-8">
        <DailyInsightCard userSign={userSign} />
      </div>
    </div>
  );
}
