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
      <Card className="w-full max-w-md text-center shadow-2xl shadow-primary/10">
        <CardHeader>
          <CardTitle className="font-headline text-4xl">Welcome to AstroGlow</CardTitle>
          <CardDescription className="text-base pt-2">
            To begin your celestial journey, please select your birth date.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-[280px] justify-start text-left font-normal text-base h-12',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleDateSelect}
                initialFocus
                captionLayout="dropdown-buttons"
                fromYear={1920}
                toYear={new Date().getFullYear()}
              />
            </PopoverContent>
          </Popover>

          {determinedSign && (
            <div className="flex flex-col items-center gap-4 p-6 bg-primary/10 rounded-lg animate-fade-in">
              <p className="text-muted-foreground">Your sign is...</p>
              <ZodiacIcon sign={determinedSign.name} className="w-16 h-16 text-accent" />
              <p className="font-headline text-3xl text-foreground">{determinedSign.name}</p>
              <Button onClick={confirmSign} size="lg" className="mt-4">
                <Sparkles className="mr-2 h-5 w-5" />
                Confirm and Enter
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
