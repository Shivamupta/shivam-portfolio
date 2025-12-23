import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "StudyNotion - EdTech Learning Platform",
    description:
      "Developed a responsive Full Stack application using React.js, Node.js, and MongoDB for seamless course management. Engineered secure REST APIs with JWT authentication, RBAC, and Razorpay payment integration. Built an interactive UI using Tailwind CSS and managed complex state efficiently with Redux Toolkit.",
    techStack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
    highlights: [
      "Secure REST APIs with JWT & RBAC",
      "Razorpay payment integration",
      "Responsive UI",
      "Redux Toolkit state management",
    ],
    github: "https://github.com/Shivamupta/Study-Notion.git",
  },
  {
    title: "Computational Drug Discovery for Alzheimer's Disease",
    description:
      "Developed an end-to-end ML pipeline to predict potent drug candidates for Alzheimer's disease targeting Acetylcholinesterase. Automated data mining from ChEMBL, calculated molecular fingerprints using PaDEL, and trained a Random Forest Regressor model. Achieved an R² score of 0.60, validating the model against 30+ algorithms using LazyPredict.",
    techStack: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "ChEMBL API",
    ],
    highlights: [
      "ML pipeline for drug prediction",
      "Random Forest Regressor",
      "R² score of 0.60",
      "Validated using LazyPredict (30+ algorithms)",
    ],
    github: "https://github.com/Shivamupta/Computational_Drug_Discovery_for_Alzheimer-s_Disease.git",
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      className="glass-card-hover p-6 md:p-8"
    >
      {/* Project Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="text-xl md:text-2xl font-bold text-foreground">
          {project.title}
        </h3>
        <Button variant="ghost" size="icon" asChild className="shrink-0">
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Github className="w-5 h-5" />
          </a>
        </Button>
      </div>

      {/* Description */}
      <p className="text-muted-foreground leading-relaxed mb-6">
        {project.description}
      </p>

      {/* Highlights */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Key Features:</h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative bg-secondary/30">
      <div className="container-max section-padding" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-primary text-sm font-medium tracking-wider uppercase"
          >
            Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
