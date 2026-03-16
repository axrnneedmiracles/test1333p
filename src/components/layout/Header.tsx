import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const Header = () => (
  <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-14 max-w-screen-2xl items-center">
      <nav className="flex w-full items-center justify-between">
        <Link href="/" className="text-2xl font-headline font-bold text-foreground flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-accent" />
          AstroGlow
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-muted-foreground transition-colors hover:text-foreground">
            Dashboard
          </Link>
          <Link href="/daily-insight" className="text-muted-foreground transition-colors hover:text-foreground">
            Daily Insight
          </Link>
          <Link href="/zodiac-guide" className="text-muted-foreground transition-colors hover:text-foreground">
            Zodiac Guide
          </Link>
        </div>
      </nav>
    </div>
  </header>
);

export default Header;
