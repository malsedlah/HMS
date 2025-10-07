import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle } from "lucide-react";

const modules = [
  {
    id: "digital-check-in",
    title: "Digital Check-In/Out",
    description: "Streamline guest arrivals and departures. Our digital check-in module allows guests to complete formalities online before they even arrive, from ID capture to payment confirmation. A simple QR code scan at a lobby kiosk or reception desk completes the process, with housekeeping instantly notified of room status changes.",
    features: [
      "Pre-arrival web form for guest details",
      "Secure ID and document capture",
      "Pre-authorized payment confirmation",
      "Lobby QR code for instant check-in",
      "Real-time room readiness updates from housekeeping",
    ],
    imageId: "digital-checkin-feature",
  },
  {
    id: "events-booking",
    title: "Events & Room Booking",
    description: "Eliminate conflicts and maximize revenue with our shared calendar. The module provides a unified view of all hotel inventory, including rooms, conference halls, and amenities. Planners can see real-time availability, place holds, and manage approvals, while the system automatically flags potential conflicts before they become problems.",
    features: [
      "Master calendar for all hotel resources",
      "Automated clash prevention and conflict alerts",
      "Customizable holds, releases, and approval workflows",
      "Detailed function-sheet exports for operations teams",
    ],
    imageId: "events-booking-feature",
  },
  {
    id: "guest-database",
    title: "Centralized Guest Database",
    description: "Know your guests like never before. Our CRM creates a single, 360° profile for every guest, combining data from the front desk, spa, F&B outlets, and housekeeping. Track preferences, stay history, and loyalty status—all in one place, with full consent management.",
    features: [
      "Single guest profile across all departments",
      "Detailed tracking of preferences, notes, and stay history",
      "Integrated loyalty tags and status management",
      "Full compliance with data privacy and consent regulations",
    ],
    imageId: "guest-db-feature",
  },
  {
    id: "reporting-analytics",
    title: "Reporting & Analytics",
    description: "Make data-driven decisions with confidence. Our analytics module provides live dashboards for key metrics like Occupancy, ADR, and RevPAR. Track pickup pace, analyze seasonality trends, and generate custom management reports in minutes, not hours.",
    features: [
      "Live dashboards for Occupancy, ADR, RevPAR",
      "Pickup pace and seasonality trend analysis",
      "Customizable management pack exports",
      "Channel mix and booking source performance",
    ],
    imageId: "analytics-feature",
  },
  {
    id: "booking-engine",
    title: "Integrated Booking Engine",
    description: "Keep all your booking channels perfectly in sync. Our engine unifies your website, Online Travel Agencies (OTAs), and event planner portals into a single source of truth for inventory. Real-time updates prevent overbooking and ensure rate parity across all channels.",
    features: [
      "Real-time sync between website, OTAs, and direct bookings",
      "Centralized inventory management to prevent overbooking",
      "Advanced rate management hooks for dynamic pricing",
      "Seamless integration with major channel managers",
    ],
    imageId: "booking-engine-feature",
  },
  {
    id: "staff-scheduling",
    title: "Staff Scheduling & Training",
    description: "Empower your team to deliver exceptional service. Create smart rosters based on forecasted demand, use shift templates for consistency, and balance workloads across your team. The integrated training portal provides onboarding guides and SOP checklists for every role.",
    features: [
      "Smart rosters and shift templates for efficient scheduling",
      "Workload balancing based on occupancy forecasts",
      "Digital onboarding guides and training materials",
      "Task tracking with Standard Operating Procedure (SOP) checklists",
    ],
    imageId: "staff-scheduling-feature",
  },
];

export default function FeaturesPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Start with arrivals, scale with intelligence.</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Golden Swan HMS is modular. Start with what you need most—like digital arrivals and event calendars—then add CRM, analytics, and staff management as you grow.
          </p>
        </div>

        <div className="mt-20 space-y-20">
          {modules.map((module, index) => {
            const image = PlaceHolderImages.find((img) => img.id === module.imageId);
            return (
              <div key={module.id} id={module.id} className="scroll-mt-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                <div className={index % 2 === 1 ? 'lg:order-last' : ''}>
                  <h2 className="text-3xl font-bold tracking-tight">{module.title}</h2>
                  <p className="mt-4 text-lg text-muted-foreground">{module.description}</p>
                  <ul className="mt-6 space-y-4">
                    {module.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {image && (
                  <div className="w-full">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="w-full rounded-2xl shadow-xl"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Ready to streamline your operations?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Let us show you how Golden Swan can be tailored to your resort's exact needs.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/contact">Book a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
