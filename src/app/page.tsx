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
    <div className="flex-grow flex flex-col items-center justify-center text-center animate-fade-in px-6 py-12">
      <div className="relative">
        <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full animate-pulse" />
        <ZodiacIcon sign={userSign.name} className="relative w-28 h-28 text-primary drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]" />
      </div>
      
      <h1 className="text-6xl md:text-8xl font-headline mt-6 tracking-tighter text-glow">
        {userSign.name}
      </h1>
      <p className="mt-4 text-xl text-muted-foreground max-w-2xl font-light leading-relaxed">
        {userSign.description}
      </p>
      
      <div className="grid md:grid-cols-2 gap-8 mt-16 w-full max-w-5xl">
        <Card className="glass border-white/5 overflow-hidden group">
          <CardHeader className="relative">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <ZodiacIcon sign={userSign.name} className="w-20 h-20" />
            </div>
            <CardTitle className="text-2xl font-headline tracking-tight">Celestial Blueprint</CardTitle>
            <CardDescription className="text-muted-foreground/80">Your cosmic signature and elemental alignment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-2">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Element</span>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">{userSign.element}</Badge>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Ruling Planet</span>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">{userSign.rulingPlanet}</Badge>
            </div>
             <div className="flex flex-col space-y-4 pt-2">
              <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground text-left">Core Traits</span>
              <div className="flex flex-wrap gap-2">
                {userSign.traits.map(trait => (
                   <Badge key={trait} variant="outline" className="border-primary/30 bg-primary/5 text-primary/90 hover:bg-primary/10 transition-colors">
                     {trait}
                   </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass-teal flex flex-col items-center justify-center p-10 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            <Wand2 className="h-16 w-16 text-primary animate-pulse" />
            <CardTitle className="mt-6 font-headline text-3xl tracking-tight">Cosmic Insight</CardTitle>
            <CardDescription className="mt-3 text-center text-lg text-muted-foreground/90">
                The stars have moved. Sync your frequency with the latest celestial shifts.
            </CardDescription>
            <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all hover:scale-105 active:scale-95">
                <Link href="/daily-insight" className="flex items-center gap-2">
                  Reveal Daily Insight <Wand2 className="w-4 h-4" />
                </Link>
            </Button>
        </Card>
      </div>
    </div>
  );
}
