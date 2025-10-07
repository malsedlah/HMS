import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { FaqSection } from '@/components/home/faq-section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ResourcesPage() {
  const caseStudyImage = PlaceHolderImages.find((img) => img.id === 'case-study-main');
  const onePagerImage = PlaceHolderImages.find((img) => img.id === 'one-pager-download');

  const beforeMetrics = [
    { label: "Check-in time", value: "10-15 mins" },
    { label: "Event conflicts", value: "Frequent" },
    { label: "Guest profiles", value: "Scattered" },
    { label: "Reporting", value: "Days" },
  ];

  const afterMetrics = [
    { label: "Check-in time", value: "↓60% (3-5 mins)" },
    { label: "Event conflicts", value: "Near-zero" },
    { label: "Guest profiles", value: "Unified" },
    { label: "Reporting", value: "Minutes" },
  ];

  return (
    <>
      <div className="bg-background">
        <div className="container py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Results, Resources & Reassurance</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Explore our proven impact, download helpful materials, and get answers to your questions.
            </p>
          </div>
        </div>
      </div>

      {/* Case Study Section */}
      <div id="case-study" className="py-16 sm:py-24 bg-card">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-base font-semibold leading-7 text-accent">Case Study</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Golden Swan Resort & Spa</h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Before implementing our HMS, the resort struggled with manual queues, double-booked event spaces, scattered guest records, and slow, laborious reporting.
              </p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Before</h3>
                  <div className="space-y-2">
                    {beforeMetrics.map(metric => (
                        <p key={metric.label} className="text-muted-foreground"><span className="font-semibold text-foreground">{metric.label}:</span> {metric.value}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">After</h3>
                   <div className="space-y-2">
                    {afterMetrics.map(metric => (
                        <p key={metric.label} className="text-muted-foreground"><span className="font-semibold text-foreground">{metric.label}:</span> {metric.value}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {caseStudyImage && (
              <Image
                src={caseStudyImage.imageUrl}
                alt={caseStudyImage.description}
                width={800}
                height={600}
                className="rounded-2xl shadow-xl"
                data-ai-hint={caseStudyImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>

       {/* Download Section */}
       <div className="py-16 sm:py-24 bg-background">
        <div className="container">
             <Card className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-2xl overflow-hidden p-8 bg-card">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Download the One-Pager</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Get a concise, shareable overview of all Golden Swan HMS modules and benefits in a single PDF document.
                    </p>
                    <div className="mt-8">
                        <Button size="lg" asChild>
                            <a href="/golden-swan-hms-one-pager.pdf" download>
                                <ArrowDownToLine className="mr-2 h-5 w-5" />
                                Download PDF
                            </a>
                        </Button>
                    </div>
                </div>
                {onePagerImage && (
                    <div className="hidden lg:block">
                        <Image
                            src={onePagerImage.imageUrl}
                            alt={onePagerImage.description}
                            width={600}
                            height={400}
                            className="rounded-2xl shadow-lg"
                            data-ai-hint={onePagerImage.imageHint}
                        />
                    </div>
                )}
             </Card>
        </div>
       </div>

      {/* FAQ Section */}
      <FaqSection />
    </>
  );
}
