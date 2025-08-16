import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question: "What technologies do you specialize in?",
    answer:
      "I specialize in modern web technologies including React, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, and Tailwind CSS. I also have experience with cloud platforms like AWS and Vercel for deployment.",
    value: "item-1",
  },
  {
    question: "How long does it typically take to complete a project?",
    answer:
      "Project timelines vary based on complexity. A simple landing page might take 1-2 weeks, while a full-stack web application could take 4-8 weeks. I always provide detailed timelines during the planning phase.",
    value: "item-2",
  },
  {
    question:
      "Do you provide ongoing support and maintenance after project completion?",
    answer:
      "Yes, I offer ongoing support and maintenance packages. This includes bug fixes, updates, performance optimization, and adding new features as your business grows.",
    value: "item-3",
  },
  {
    question:
      "Can you work with existing codebases or only start from scratch?",
    answer:
      "I can work with both! Whether you need a complete overhaul of an existing application, want to add new features, or prefer starting fresh, I'm comfortable with all scenarios.",
    value: "item-4",
  },
  {
    question: "What is your development process?",
    answer:
      "My process includes requirement gathering, planning & design, development, testing & optimization, and deployment. I maintain clear communication throughout and provide regular updates on progress.",
    value: "item-5",
  },
  {
    question: "Do you offer hosting and domain setup services?",
    answer:
      "Yes, I can help with hosting setup, domain configuration, SSL certificates, and deployment to various cloud platforms. I'll ensure your application is properly configured and optimized for production.",
    value: "item-6",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Frequently Asked{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Questions
        </span>
      </h2>

      <Accordion type="single" collapsible className="w-full AccordionRoot">
        {FAQList.map(({ question, answer, value }: FAQProps) => (
          <AccordionItem key={value} value={value}>
            <AccordionTrigger className="text-left">
              {question}
            </AccordionTrigger>
            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <h3 className="font-medium mt-4">
        Still have questions?{" "}
        <a
          href="#contact"
          className="text-primary transition-all border-primary hover:border-b-2"
        >
          Contact me
        </a>
      </h3>
    </section>
  );
};
