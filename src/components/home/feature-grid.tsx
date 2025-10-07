import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, CalendarDays, Users, BarChart3, Globe, ClipboardList } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <QrCode className="h-10 w-10 text-accent" />,
    title: 'Digital Check-In/Out',
    description: 'Web/mobile pre-check, QR confirmation, instant keys.',
    href: "/features#digital-check-in"
  },
  {
    icon: <CalendarDays className="h-10 w-10 text-accent" />,
    title: 'Events & Room Booking',
    description: 'Shared availability, holds, approvals, auto-conflict checks.',
    href: "/features#events-booking"
  },
  {
    icon: <Users className="h-10 w-10 text-accent" />,
    title: 'Centralized Guest Database',
    description: 'Preferences, history, consents, notes—one place.',
    href: "/features#guest-database"
  },
  {
    icon: <BarChart3 className="h-10 w-10 text-accent" />,
    title: 'Reporting & Analytics',
    description: 'Occupancy, ADR, RevPAR, pickup pace, channel mix.',
    href: "/features#reporting-analytics"
  },
  {
    icon: <Globe className="h-10 w-10 text-accent" />,
    title: 'Integrated Booking Engine',
    description: 'Website + OTAs + planners in sync.',
    href: "/features#booking-engine"
  },
  {
    icon: <ClipboardList className="h-10 w-10 text-accent" />,
    title: 'Staff Scheduling & Training',
    description: 'Rosters, load balancing, SOP checklists.',
    href: "/features#staff-scheduling"
  },
];

export function FeatureGrid() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">One integrated HMS. Six modules.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for resorts with multi-channel bookings and seasonal staffing.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Link href={feature.href} key={feature.title} className="block group">
              <Card className="h-full hover:shadow-2xl transition-shadow duration-300 rounded-2xl">
                <CardHeader className="flex flex-row items-center gap-4">
                  {feature.icon}
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
