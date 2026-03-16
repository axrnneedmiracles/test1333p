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
    <div className="flex-grow flex flex-col items-center justify-center pt-10 px-6">
       <h1 className="text-5xl md:text-7xl font-headline text-center text-glow tracking-tighter">
         Cosmic Insight
       </h1>
       <p className="mt-4 text-xl text-muted-foreground text-center max-w-lg font-light">
         Tap the card to sync your consciousness with today's celestial frequency.
       </p>
      <div className="w-full max-w-md h-[30rem] [perspective:1000px] mt-12 relative">
         <div className="absolute inset-0 blur-3xl bg-primary/10 rounded-full -z-10 animate-pulse" />
        <DailyInsightCard userSign={userSign} />
      </div>
    </div>
  );
}
