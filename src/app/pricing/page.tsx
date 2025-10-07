import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Start",
    description: "For properties wanting to streamline arrivals and events.",
    modules: "Arrivals + Calendar",
    features: [
      "Digital Check-In/Out",
      "Events & Room Booking",
      "Basic Onboarding",
      "Email Support",
    ],
    cta: "Get a Quote",
  },
  {
    name: "Grow",
    description: "For hotels focused on guest relationships and data.",
    modules: "Add CRM + Analytics",
    features: [
      "All 'Start' features",
      "Centralized Guest Database",
      "Reporting & Analytics",
      "Standard Onboarding & Training",
      "Priority Email & Chat Support",
    ],
    cta: "Get a Quote",
    popular: true,
  },
  {
    name: "Scale",
    description: "The complete suite for optimizing all operations.",
    modules: "All modules + premium support",
    features: [
      "All 'Grow' features",
      "Integrated Booking Engine",
      "Staff Scheduling & Training",
      "Dedicated Onboarding Manager",
      "24/7 Phone & Chat Support (SLA)",
    ],
    cta: "Get a Quote",
  },
];

export default function PricingPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Simple tiers. Start where you are.</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Transparent pricing that grows with your business. Choose the package that fits your current needs and scale up anytime.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col rounded-2xl ${tier.popular ? 'border-2 border-primary shadow-2xl' : ''}`}>
              <CardHeader className="relative">
                {tier.popular && <div className="absolute top-0 right-6 -mt-3"><div className="bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-full">Most Popular</div></div>}
                <CardTitle className="text-3xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <p className="pt-4 text-accent font-semibold text-lg">{tier.modules}</p>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full" variant={tier.popular ? 'default' : 'secondary'}>
                  <Link href="/contact">{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
