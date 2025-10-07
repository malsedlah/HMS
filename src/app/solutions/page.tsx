import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const solutions = [
  {
    team: "Front Office",
    benefit: "Shorter queues, fewer corrections, happier guests.",
    imageId: "front-office-solution",
  },
  {
    team: "Events/MICE",
    benefit: "No overlaps, better utilization, clearer function sheets.",
    imageId: "events-mice-solution",
  },
  {
    team: "Housekeeping",
    benefit: "Live room status, prioritized turns, fewer calls.",
    imageId: "housekeeping-solution",
  },
  {
    team: "F&B & Spa",
    benefit: "See guest preferences, targeted offers, more upsell.",
    imageId: "fandb-spa-solution",
  },
  {
    team: "Management",
    benefit: "One source of truth, faster reports, better forecasting.",
    imageId: "management-solution",
  },
];

export default function SolutionsPage() {
  return (
    <div className="bg-card">
      <div className="container py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">A single platform for every team.</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Golden Swan HMS breaks down silos, giving every department the tools and information they need to excel.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const image = PlaceHolderImages.find((img) => img.id === solution.imageId);
            return (
              <Card key={solution.team} className="overflow-hidden rounded-2xl flex flex-col">
                {image && (
                  <div className="aspect-w-3 aspect-h-2">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{solution.team}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-lg text-muted-foreground">{solution.benefit}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Curious to see it in action?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We can prepare a demo that focuses on the challenges and goals of your most important teams.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/contact">See a Tailored Demo</Link>
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
