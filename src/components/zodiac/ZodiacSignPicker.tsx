'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { getZodiacSignFromDate, type ZodiacSign } from '@/lib/zodiac';
import { ZodiacIcon } from '../icons/ZodiacIcon';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

type ZodiacSignPickerProps = {
  onSignSet: (signName: string) => void;
};

export default function ZodiacSignPicker({ onSignSet }: ZodiacSignPickerProps) {
  const [date, setDate] = useState<Date>();
  const [determinedSign, setDeterminedSign] = useState<ZodiacSign | null>(null);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate) {
      setDeterminedSign(getZodiacSignFromDate(selectedDate));
    } else {
      setDeterminedSign(null);
    }
  };

  const confirmSign = () => {
    if (determinedSign) {
      onSignSet(determinedSign.name);
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center animate-fade-in">
      <Card className="glass w-full max-w-md text-center border-white/5 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
        <CardHeader>
          <CardTitle className="font-headline text-5xl tracking-tighter text-glow">AstroGlow</CardTitle>
          <CardDescription className="text-lg pt-4 text-muted-foreground/80 font-light">
            Sync your frequency with the stars. Select your origin date.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8 pb-10">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-[280px] justify-start text-left font-normal text-lg h-14 bg-white/5 border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-3 h-5 w-5 text-primary" />
                {date ? format(date, 'PPP') : <span>Select date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 border-white/10 bg-card/95 backdrop-blur-xl">
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateSelect}
                initialFocus
                captionLayout="dropdown"
                fromYear={1920}
                toYear={new Date().getFullYear()}
                className="bg-transparent"
              />
            </PopoverContent>
          </Popover>

          {determinedSign && (
            <div className="flex flex-col items-center gap-6 p-8 bg-primary/5 border border-primary/20 rounded-2xl animate-fade-in w-full relative overflow-hidden">
               <div className="absolute inset-0 bg-radial-gradient from-primary/10 to-transparent pointer-events-none" />
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Origin Alignment</p>
              <ZodiacIcon sign={determinedSign.name} className="w-20 h-20 text-primary drop-shadow-[0_0_15px_rgba(0,255,255,0.4)]" />
              <p className="font-headline text-4xl text-foreground tracking-tight text-glow">{determinedSign.name}</p>
              <Button onClick={confirmSign} size="lg" className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,255,0.3)] h-14 text-lg">
                <Sparkles className="mr-2 h-5 w-5" />
                Confirm Origin
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
