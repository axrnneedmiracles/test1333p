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
        <Card className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-card to-primary/20 border-primary/30">
          <Sparkles className="w-20 h-20 text-accent animate-pulse" />
          <Button onClick={handleReveal} className="mt-8" size="lg">
            <Wand2 className="mr-2 h-5 w-5" />
            Reveal My Insight
          </Button>
        </Card>
      </div>

      {/* Card Back */}
      <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
        <Card className="w-full h-full flex flex-col items-center justify-center p-6 md:p-8 text-center bg-gradient-to-br from-card to-accent/20 border-accent/30">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center">
              <Loader2 className="w-16 h-16 animate-spin text-accent" />
              <p className="mt-4 text-muted-foreground">The stars are aligning for you...</p>
            </div>
          ) : (
            <CardContent className="flex flex-col items-center justify-center">
              <Sparkles className="w-8 h-8 text-accent" />
              <p className="mt-4 text-lg md:text-xl leading-relaxed text-foreground/90">
                {insight}
              </p>
               <Button variant="ghost" size="sm" onClick={() => setIsFlipped(false)} className="mt-8 text-muted-foreground">
                 Close
               </Button>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
