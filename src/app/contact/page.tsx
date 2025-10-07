import DemoForm from '@/components/demo-form';
import { Mail, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Let's build a more efficient future for your resort.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Fill out the form to schedule a personalized demo, and our team will show you exactly how Golden Swan HMS can be tailored to your property. For other inquiries, feel free to reach out to us directly.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-accent" />
                <a href="mailto:sales@goldenswanhms.com" className="text-lg hover:underline">
                  sales@goldenswanhms.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6 text-accent" />
                <a href="tel:+1234567890" className="text-lg hover:underline">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>
          <div className="w-full">
            <DemoForm />
          </div>
        </div>
      </div>
    </div>
  );
}
