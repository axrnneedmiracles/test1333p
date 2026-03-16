'use client';

import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { type ZodiacSign } from '@/lib/zodiac';
import { ZodiacIcon } from '@/components/icons/ZodiacIcon';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ZodiacDetailDialogProps = {
  signs: ZodiacSign[];
};

// This is a bit of a workaround to have a single DialogContent for multiple triggers.
// We are re-finding the sign from the trigger's text content.
// A more robust solution might involve state management (e.g., Zustand or Context)
// to set the active sign, but this is simpler for this use case.
export default function ZodiacDetailDialog({ signs }: ZodiacDetailDialogProps) {
    const findSignByName = (name: string) => signs.find(s => s.name === name);

    return (
        <>
        {signs.map(sign => {
             const placeholderImage = PlaceHolderImages.find(p => p.id === sign.image);
             return (
                <DialogContent key={sign.name} className="sm:max-w-[425px] bg-card/80 backdrop-blur-sm" onOpenAutoFocus={
                    (e) => {
                        const trigger = document.querySelector(`[data-state="open"]`) as HTMLElement;
                        if(trigger && trigger.innerText.includes(sign.name)){
                            //This is a hack to make sure the right dialog content is shown
                        } else {
                            e.preventDefault();
                            const actualTrigger = Array.from(document.querySelectorAll('[role="dialog"]')).find(d => d.querySelector(`[data-state="open"]`));
                            if (actualTrigger) {
                                (actualTrigger as HTMLElement).style.display = 'none';
                            }
                        }
                    }
                }>
                    {placeholderImage && (
                        <div className="absolute inset-0 z-0 overflow-hidden rounded-lg">
                            <Image
                            src={placeholderImage.imageUrl}
                            alt={placeholderImage.description}
                            fill
                            className="object-cover opacity-10"
                            data-ai-hint={placeholderImage.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                        </div>
                    )}
                    <div className="relative z-10">
                        <DialogHeader className="items-center text-center">
                        <ZodiacIcon sign={sign.name} className="w-20 h-20 text-accent drop-shadow-[0_0_10px_hsl(var(--accent)/0.5)]" />
                        <DialogTitle className="font-headline text-4xl mt-2">{sign.name}</DialogTitle>
                        <DialogDescription>{sign.dateRange}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                        <p className="text-center text-muted-foreground">{sign.longDescription}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex justify-between items-center bg-black/20 p-3 rounded-md">
                            <span className="font-semibold text-muted-foreground">Element</span>
                            <Badge variant="secondary">{sign.element}</Badge>
                            </div>
                            <div className="flex justify-between items-center bg-black/20 p-3 rounded-md">
                            <span className="font-semibold text-muted-foreground">Ruling Planet</span>
                            <Badge variant="secondary">{sign.rulingPlanet}</Badge>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold text-muted-foreground text-center">Core Traits</h4>
                            <div className="flex flex-wrap gap-2 justify-center">
                            {sign.traits.map(trait => (
                                <Badge key={trait} variant="outline" className="text-foreground/90">{trait}</Badge>
                            ))}
                            </div>
                        </div>
                        </div>
                    </div>
                </DialogContent>
             )
        })}
        </>
    );
}