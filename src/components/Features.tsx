import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import imageAI from "../assets/growth.png";
import imageChat from "../assets/reflecting.png";
import imageCareer from "../assets/looking-ahead.png";

interface FeatureProps {
  title: string;
  description: string;
  image: string;
}

const features: FeatureProps[] = [
  {
    title: "Frontend Development",
    description:
      "Expert in building responsive, interactive user interfaces using React, Next.js, TypeScript, and modern CSS frameworks like Tailwind CSS.",
    image: imageAI,
  },
  {
    title: "Backend Development",
    description:
      "Skilled in creating robust server-side applications with Node.js, Express, and databases. Experience with REST APIs and authentication systems.",
    image: imageChat,
  },
  {
    title: "Blockchain & Performance",
    description:
      "Specialized in blockchain technologies and performance optimization. Achieved 35% reduction in page load time through strategic optimizations.",
    image: imageCareer,
  },
];

const featureList: string[] = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "REST APIs",
  "Tailwind CSS",
  "Git & GitHub",
  "Blockchain",
  "Performance Optimization",
  "Responsive Design",
  "Agile Development",
];

export const Features = () => {
  return (
    <section id="skills" className="container py-24 sm:py-32 space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center">
        Technical{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Skills & Expertise
        </span>
      </h2>

      <div className="flex flex-wrap md:justify-center gap-4">
        {featureList.map((feature: string) => (
          <div key={feature}>
            <Badge variant="secondary" className="text-sm">
              {feature}
            </Badge>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map(({ title, description, image }: FeatureProps) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
            </CardHeader>

            <CardContent>{description}</CardContent>

            <CardFooter>
              <img
                src={image}
                alt={title}
                className="w-[200px] lg:w-[300px] mx-auto"
              />
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
};
