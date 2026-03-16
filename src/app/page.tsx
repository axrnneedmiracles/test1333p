'use client';

import { useUserZodiac } from '@/lib/hooks/use-user-zodiac';
import ZodiacSignPicker from '@/components/zodiac/ZodiacSignPicker';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ZodiacIcon } from '@/components/icons/ZodiacIcon';
import { Loader2, Wand2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const { userSign, setZodiacSign, isLoading } = useUserZodiac();

  if (isLoading) {
    return (
      <div className="flex-grow flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!userSign) {
    return <ZodiacSignPicker onSignSet={setZodiacSign} />;
  }

  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center animate-fade-in">
      <ZodiacIcon sign={userSign.name} className="w-24 h-24 text-accent drop-shadow-[0_0_15px_hsl(var(--accent)/0.7)]" />
      <h1 className="text-5xl md:text-7xl font-headline mt-4">
        Welcome, {userSign.name}
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">{userSign.description}</p>
      
      <div className="grid md:grid-cols-2 gap-6 mt-12 w-full max-w-4xl">
        <Card className="text-left">
          <CardHeader>
            <CardTitle>Your Celestial Blueprint</CardTitle>
            <CardDescription>Key characteristics of your sign.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Element</span>
              <Badge variant="secondary">{userSign.element}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Ruling Planet</span>
              <Badge variant="secondary">{userSign.rulingPlanet}</Badge>
            </div>
             <div className="flex flex-col space-y-2 pt-2">
              <span className="text-muted-foreground">Core Traits</span>
              <div className="flex flex-wrap gap-2">
                {userSign.traits.map(trait => (
                   <Badge key={trait} variant="outline" className="border-primary/50 text-primary-foreground/80">{trait}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="flex flex-col items-center justify-center bg-primary/20 border-primary/50 p-8">
            <Wand2 className="h-12 w-12 text-accent" />
            <CardTitle className="mt-4 font-headline text-2xl">Ready for your insight?</CardTitle>
            <CardDescription className="mt-2 text-center">
                Discover what the cosmos has in store for you today.
            </CardDescription>
            <Button asChild className="mt-6">
                <Link href="/daily-insight">Reveal Your Daily Cosmic Insight</Link>
            </Button>
        </Card>
      </div>
    </div>
  );
}
