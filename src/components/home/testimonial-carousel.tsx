import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function TestimonialCarousel() {
  const avatarImage = PlaceHolderImages.find((img) => img.id === 'testimonial-avatar-1');

  const testimonials = [
    {
      quote: "Queues dropped immediately. Events stopped colliding. We finally see the whole guest.",
      name: "Alex Johnson",
      title: "Front Office Manager, 120-room resort",
      avatar: avatarImage,
    },
    // Add more testimonials here if needed
  ];

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                    <div className="flex flex-col items-center text-center">
                      {testimonial.avatar && (
                        <Image
                          src={testimonial.avatar.imageUrl}
                          alt={testimonial.avatar.description}
                          width={80}
                          height={80}
                          className="rounded-full mb-6"
                          data-ai-hint={testimonial.avatar.imageHint}
                        />
                      )}
                      <blockquote className="max-w-2xl mx-auto text-2xl font-medium leading-tight sm:text-3xl font-headline">
                        “{testimonial.quote}”
                      </blockquote>
                      <cite className="mt-6 not-italic">
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-muted-foreground">{testimonial.title}</div>
                      </cite>
                    </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
