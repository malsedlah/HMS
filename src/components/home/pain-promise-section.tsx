import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const items = [
    {
        pain: "Manual check-ins",
        promise: "Digital arrivals in minutes"
    },
    {
        pain: "Double-booked halls",
        promise: "Smart conflict prevention"
    },
    {
        pain: "Scattered records",
        promise: "One 360° guest profile"
    }
];

export function PainPromiseSection() {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div key={index} className="text-center">
                            <h3 className="text-2xl font-semibold text-muted-foreground">{item.pain}</h3>
                            <ArrowRight className="mx-auto my-4 h-8 w-8 text-accent" />
                            <h3 className="text-2xl font-semibold text-foreground">{item.promise}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
