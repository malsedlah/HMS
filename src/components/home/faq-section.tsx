import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: "How is our existing guest and booking data migrated?",
    answer: "Our dedicated onboarding team handles the entire migration process. We work with your existing systems to export data securely and map it to Golden Swan HMS, ensuring a seamless transition with zero data loss and minimal downtime."
  },
  {
    question: "What kind of integrations do you support?",
    answer: "Golden Swan HMS is built on a modern API-first architecture. We support integrations with hundreds of leading hospitality apps, including channel managers, payment gateways, POS systems, and marketing automation tools. We can also build custom integrations for your specific needs."
  },
  {
    question: "What does staff training involve?",
    answer: "Training is tailored to each department. We provide a mix of on-site workshops, remote video sessions, and a comprehensive e-learning portal with SOP checklists. Our goal is to make your team confident and proficient from day one."
  },
  {
    question: "How do you ensure data security and compliance?",
    answer: "Security is our top priority. The system features role-based access control, full audit trails, and end-to-end encryption. We are fully compliant with PCI DSS for payments and help you manage guest data in line with regulations like GDPR."
  }
];


export function FaqSection() {
  return (
    <section className="py-16 sm:py-24 bg-card">
      <div className="container max-w-4xl">
        <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Answers to common questions about our platform.
            </p>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
