import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";

enum PopularPlanType {
  NO = 0,
  YES = 1,
}

interface PricingProps {
  title: string;
  popular: PopularPlanType;
  price: string;
  description: string;
  buttonText: string;
  benefitList: string[];
}

const pricingList: PricingProps[] = [
  {
    title: "Landing Pages",
    popular: 0,
    price: "Custom",
    description:
      "Professional landing pages that convert visitors into customers with modern design and optimization.",
    buttonText: "Get Quote",
    benefitList: [
      "Responsive Design",
      "SEO Optimization",
      "Contact Forms",
      "Analytics Integration",
      "Fast Loading",
      "Mobile First",
    ],
  },
  {
    title: "Web Applications",
    popular: 1,
    price: "Custom",
    description:
      "Full-stack web applications with modern technologies, databases, and cloud deployment.",
    buttonText: "Get Quote",
    benefitList: [
      "Frontend & Backend",
      "Database Design",
      "User Authentication",
      "API Development",
      "Cloud Deployment",
      "Ongoing Support",
      "Performance Optimization",
    ],
  },
  {
    title: "E-commerce Solutions",
    popular: 0,
    price: "Custom",
    description:
      "Complete e-commerce platforms with payment integration, inventory management, and admin panels.",
    buttonText: "Get Quote",
    benefitList: [
      "Product Management",
      "Payment Gateway",
      "Order Processing",
      "Inventory System",
      "Admin Dashboard",
      "Mobile App",
      "Analytics & Reports",
      "Security Features",
      "Multi-language Support",
      "Shipping Integration",
      "Customer Support",
      "Performance Monitoring",
    ],
  },
];

export const Pricing = () => {
  const handleRedirect = () => {
    window.open("#contact", "_self");
  };

  return (
    <section id="services" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold text-center">
        My{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Services
        </span>{" "}
        & Solutions
      </h2>
      <h3 className="text-xl text-center text-muted-foreground pt-4 pb-8">
        From simple landing pages to complex web applications, I deliver
        solutions that drive results.
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingList.map((pricing) => (
          <Card
            key={pricing.title}
            className={
              pricing.popular === PopularPlanType.YES
                ? "drop-shadow-xl shadow-black/10 dark:shadow-white/10"
                : ""
            }
          >
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {pricing.title}
                {pricing.popular === PopularPlanType.YES ? (
                  <Badge variant="secondary" className="text-sm text-primary">
                    Most Popular
                  </Badge>
                ) : null}
              </CardTitle>
              <div>
                <span className="text-3xl font-bold">{pricing.price}</span>
                <span className="text-muted-foreground"> Pricing</span>
              </div>
              <CardDescription>{pricing.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <Button className="w-full" onClick={handleRedirect}>
                {pricing.buttonText}
              </Button>
            </CardContent>

            <hr className="w-4/5 m-auto mb-4" />

            <CardFooter className="flex">
              <div className="space-y-4">
                {pricing.benefitList.map((benefit: string) => (
                  <span key={benefit} className="flex">
                    <Check className="text-green-500" />
                    <h3 className="ml-2">{benefit}</h3>
                  </span>
                ))}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};
