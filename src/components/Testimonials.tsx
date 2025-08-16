import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface TestimonialProps {
  name: string;
  comment: string;
  role?: string;
}

const testimonials: TestimonialProps[] = [
  {
    name: "Performance Optimization",
    comment:
      "Achieved 35% reduction in page load time through strategic API optimization and lazy loading implementation.",
    role: "AssetMantle Project",
  },
  {
    name: "Blockchain Development",
    comment:
      "Led development of OneMantra dashboard with secure wallet integrations and complex blockchain UI flows.",
    role: "Next.js & React",
  },
  {
    name: "System Migration",
    comment:
      "Successfully migrated monolithic frontends to modular React components with seamless API integration.",
    role: "Accelya Services",
  },
  {
    name: "Security Implementation",
    comment:
      "Enhanced security with role-based access control and token-based authentication systems.",
    role: "Enterprise Solutions",
  },
];

export const Testimonials = () => {
  return (
    <section id="achievements" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold">
        Key{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Achievements & Highlights
        </span>
      </h2>

      <p className="text-xl text-muted-foreground pt-4 pb-8">
        Notable accomplishments and technical achievements from my professional
        experience.
      </p>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <Card key={index} className="max-w-md mx-auto">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <Avatar>
                <AvatarImage src="" alt={testimonial.name} />
                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                <CardDescription>{testimonial.role}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {testimonial.comment}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
