import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTASection() {
    return (
        <section className="py-16 sm:py-24 bg-primary">
            <div className="container text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
                    Ready to say goodbye to operational chaos?
                </h2>
                <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                    See how Golden Swan HMS can transform your resort's efficiency and guest experience. 
                    Get a personalized demo tailored to your property's unique needs.
                </p>
                <div className="mt-10">
                    <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/contact">Book a Free Demo</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
