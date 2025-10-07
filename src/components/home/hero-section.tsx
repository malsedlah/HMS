import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Cloud, Zap } from 'lucide-react';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section className="relative h-[80vh] min-h-[600px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/50 to-transparent" />
      <div className="relative z-10 flex h-full items-center justify-center text-center">
        <div className="container text-pearl-white max-w-4xl space-y-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl font-headline">
            One HMS. Six modules. Zero chaos.
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-200 max-w-2xl mx-auto">
            Streamline your resort’s operations with Golden Swan HMS—digital check-ins, shared event calendars, a single guest profile, and live dashboards in one platform.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/contact">Book a Demo</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
              <Link href="/resources">Download One-Pager</Link>
            </Button>
          </div>
          <div className="mt-12 flex justify-center items-center gap-x-6 gap-y-4 flex-wrap">
            <Badge variant="outline" className="border-gray-400 text-gray-200">
                <ShieldCheck className="mr-2 h-4 w-4" /> Role-based access
            </Badge>
            <Badge variant="outline" className="border-gray-400 text-gray-200">
                <Cloud className="mr-2 h-4 w-4" /> Cloud/Hybrid
            </Badge>
            <Badge variant="outline" className="border-gray-400 text-gray-200">
                <Zap className="mr-2 h-4 w-4" /> Fast rollout (≤8 months)
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
