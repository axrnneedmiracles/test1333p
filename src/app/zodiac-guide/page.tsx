import { zodiacSigns, type ZodiacSign } from '@/lib/zodiac';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ZodiacIcon } from '@/components/icons/ZodiacIcon';
import ZodiacDetailDialog from '@/components/zodiac/ZodiacDetailDialog';

export default function ZodiacGuidePage() {
  return (
    <div className="animate-fade-in">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-headline">The Zodiac Guide</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore the twelve signs of the zodiac, each with its own unique celestial blueprint, strengths, and mysteries.
        </p>
      </div>

      <Dialog>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-12">
          {zodiacSigns.map((sign) => (
            <DialogTrigger key={sign.name} asChild>
              <Card className="group cursor-pointer transition-all duration-300 hover:bg-card/60 hover:border-accent hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-2">
                <CardHeader className="items-center text-center">
                  <ZodiacIcon
                    sign={sign.name}
                    className="w-16 h-16 text-gold transition-colors duration-300 group-hover:text-accent"
                  />
                  <CardTitle className="font-headline text-2xl mt-4">{sign.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-sm text-muted-foreground">
                  <p>{sign.dateRange}</p>
                </CardContent>
              </Card>
            </DialogTrigger>
          ))}
        </div>
        {/* This seems odd, but DialogTrigger only clones the child. We need a single Dialog with multiple triggers, but the content needs to be dynamic. We can achieve this by managing state, or creating a component that wraps Dialog and Trigger */}
        {/* For simplicity here, let's create a single dialog and pass the content dynamically. Let's refactor this. */}
        <ZodiacDetailDialog signs={zodiacSigns} />
      </Dialog>
    </div>
  );
}
