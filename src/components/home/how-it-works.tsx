import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
    {
        step: "01",
        title: "Assess & Configure",
        description: "Connect channels, define roles, migrate data."
    },
    {
        step: "02",
        title: "Pilot & Train",
        description: "Front desk first, then events, then CRM & analytics."
    },
    {
        step: "03",
        title: "Go Live & Optimize",
        description: "Dashboards, alerts, continuous improvement."
    }
]

export function HowItWorks() {
    return (
        <section className="py-16 sm:py-24 bg-card">
            <div className="container">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">A Phased Rollout in Under 8 Months</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Our expert team guides you through every stage, ensuring a smooth transition with minimal disruption.
                    </p>
                </div>

                <div className="relative mt-16">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 md:top-1/2 md:-translate-y-1/2 bg-accent text-accent-foreground h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg">
                                    {step.step}
                                </div>
                                <Card className="text-center pt-8 md:pt-4 bg-background rounded-2xl">
                                    <CardHeader>
                                        <CardTitle>{step.title}</CardTitle>
                                        <CardDescription>{step.description}</CardDescription>
                                    </CardHeader>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
