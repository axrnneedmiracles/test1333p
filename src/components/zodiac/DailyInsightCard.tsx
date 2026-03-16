'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ZodiacSign } from '@/lib/zodiac';
import { useDailyInsight } from '@/lib/hooks/use-daily-insight';
import { getDailyCosmicInsightAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

type DailyInsightCardProps = {
  userSign: ZodiacSign;
};

export default function DailyInsightCard({ userSign }: DailyInsightCardProps) {
  const { insight: storedInsight, saveInsight } = useDailyInsight(userSign.name);
  const [isFlipped, setIsFlipped] = useState(!!storedInsight);
  const [isLoading, setIsLoading] = useState(false);
  const [insight, setInsight] = useState<string | null>(storedInsight);
  const { toast } = useToast();

  const handleReveal = async () => {
    if (insight) {
      setIsFlipped(true);
      return;
    }

    setIsFlipped(true);
    setIsLoading(true);

    const result = await getDailyCosmicInsightAction({ zodiacSign: userSign.name });
    
    if (result.error) {
      toast({
        variant: "destructive",
        title: "Oh no, a cosmic disturbance!",
        description: result.error,
      });
      // Flip back on error
      setTimeout(() => setIsFlipped(false), 500); 
    } else if (result.insight) {
      setInsight(result.insight);
      saveInsight(result.insight);
    }
    
    setIsLoading(false);
  };

  return (
    <div
      className={cn(
        'relative w-full h-full [transform-style:preserve-3d] transition-transform duration-700',
        isFlipped && '[transform:rotateY(180deg)]'
      )}
    >
      {/* Card Front */}
      <div className="absolute w-full h-full [backface-visibility:hidden]">
        <Card className="glass-teal w-full h-full flex flex-col items-center justify-center border-primary/20 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50" />
          <Sparkles className="w-24 h-24 text-primary animate-pulse relative z-10 drop-shadow-[0_0_15px_rgba(0,255,255,0.4)]" />
          <Button onClick={handleReveal} className="mt-10 relative z-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,255,0.3)]" size="lg">
            <Wand2 className="mr-2 h-5 w-5" />
            Reveal My Insight
          </Button>
        </Card>
      </div>

      {/* Card Back */}
      <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
        <Card className="glass w-full h-full flex flex-col items-center justify-center p-8 md:p-10 text-center border-white/10 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          {isLoading ? (
            <div className="flex flex-col items-center justify-center relative z-10">
              <Loader2 className="w-16 h-16 animate-spin text-primary" />
              <p className="mt-6 text-muted-foreground font-light tracking-wide uppercase text-sm">Synchronizing celestial data...</p>
            </div>
          ) : (
            <CardContent className="flex flex-col items-center justify-center relative z-10">
              <Sparkles className="w-10 h-10 text-primary opacity-50" />
              <p className="mt-6 text-lg md:text-xl leading-relaxed text-foreground/90 font-light italic">
                "{insight}"
              </p>
               <Button variant="ghost" size="sm" onClick={() => setIsFlipped(false)} className="mt-10 text-muted-foreground hover:text-primary transition-colors hover:bg-white/5">
                 Close
               </Button>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
