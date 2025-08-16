import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

interface ProjectProps {
  title: string;
  company: string;
  duration: string;
  description: string;
  technologies: string[];
  achievements: string[];
  location: string;
}

const projects: ProjectProps[] = [
  {
    title: "OneMantra Dashboard",
    company: "AssetMantle",
    duration: "February 2024 – Present",
    description:
      "Led development of the OneMantra dashboard using Next.js, which boosted frontend performance and responsiveness.",
    technologies: [
      "Next.js",
      "React",
      "REST APIs",
      "Blockchain",
      "Performance Optimization",
    ],
    achievements: [
      "Led development of the OneMantra dashboard using Next.js",
      "Built reusable React components and integrated REST APIs for dynamic blockchain data rendering",
      "Achieved a 35% reduction in page load time by optimizing API calls and implementing lazy loading strategies",
      "Implemented secure wallet integrations and streamlined complex blockchain-based UI flows",
    ],
    location: "Remote",
  },
  {
    title: "Airline Financial Systems Dashboard",
    company: "Accelya Services India Pvt. Ltd",
    duration: "January 2023 – January 2024",
    description:
      "Engineered internal dashboards for airline financial systems using React and Node.js.",
    technologies: [
      "React",
      "Node.js",
      "REST APIs",
      "Authentication",
      "Agile Development",
    ],
    achievements: [
      "Engineered internal dashboards for airline financial systems using React and Node.js",
      "Migrated monolithic frontends to modular, maintainable React components with seamless API integration",
      "Enhanced security with role-based access control and token-based authentication systems",
      "Collaborated with cross-functional teams in Agile sprints to deliver production-grade features",
    ],
    location: "Pune, India",
  },
  {
    title: "Big Data Analytics Platform",
    company: "Hitachi Vantara",
    duration: "June 2022 – December 2022",
    description:
      "Internship focused on digital insights and big data analytics solutions.",
    technologies: ["Big Data", "Analytics", "Data Processing", "Insights"],
    achievements: [
      "Gained hands-on experience with big data analytics platforms",
      "Worked on digital insights and data processing solutions",
      "Collaborated with experienced data scientists and engineers",
      "Contributed to various analytics projects and data visualization initiatives",
    ],
    location: "Pune, India",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="container py-24 sm:py-32 space-y-8">
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center">
        My{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Projects & Experience
        </span>
      </h2>

      <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto">
        Here are some of the key projects I've worked on, showcasing my
        expertise in web development, blockchain technologies, and performance
        optimization.
      </p>

      <div className="grid gap-8">
        {projects.map((project, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="bg-muted/50">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl">{project.title}</CardTitle>
                  <CardDescription className="text-lg">
                    {project.company} • {project.duration} • {project.location}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary">{project.technologies[0]}</Badge>
                  <Badge variant="outline">{project.technologies[1]}</Badge>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-6">
              <p className="text-lg text-muted-foreground mb-6">
                {project.description}
              </p>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Key Achievements:</h4>
                <ul className="space-y-2">
                  {project.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t">
                <h4 className="font-semibold mb-3">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
