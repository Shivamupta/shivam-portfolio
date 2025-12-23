import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    institution: "J.C. Bose University of Sciences and Technologies",
    degree: "MCA (Master of Computer Applications)",
    cgpa: "7 CGPA",
    year: "Pursuing (2026)",
    icon: GraduationCap,
  },
  {
    institution: "Mukand Lal National College, Yamunanagar",
    degree: "BCA (Bachelor of Computer Applications)",
    cgpa: "7.3 CGPA",
    year: "2024",
    icon: GraduationCap,
  },
];

const certifications = [
  {
    name: "Personality Development and Language Skills Certificate",
    link: "https://drive.google.com/file/d/1_vmqaYGvmJDHRVN0m9ZGmsyvBW3R8cyM/view?usp=sharing",
  },
  {
    name: "Inter-District Level Science Exhibition Certificate",
    link: "https://drive.google.com/file/d/1pIa78kQmRggXCMkBOd25Oa5sF41sRqJS/view?usp=sharing",
  },
];

const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative">
      <div className="container-max section-padding" ref={ref}>
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-primary text-sm font-medium tracking-wider uppercase"
          >
            Background
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
          >
            Education & Certifications
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
          />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Education Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent transform md:-translate-x-1/2" />

            {education.map((item, index) => (
              <motion.div
                key={item.institution}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className={`relative flex items-center gap-8 mb-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10">
                  <div className="timeline-dot" />
                </div>

                {/* Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm text-primary font-medium">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {item.degree}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      {item.institution}
                    </p>
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                      {item.cgpa}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-16"
          >
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Award className="w-5 h-5 text-primary" />
              Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="glass-card p-4 flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground text-sm hover:text-primary transition-colors underline-offset-2 hover:underline"
                    >
                      {cert.name}
                    </a>
                  ) : (
                    <span className="text-muted-foreground text-sm">{cert.name}</span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
