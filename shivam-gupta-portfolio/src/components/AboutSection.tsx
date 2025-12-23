import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import profilePhoto from "@/assets/profile-photo.jpg";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative bg-secondary/30">
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-primary text-sm font-medium tracking-wider uppercase"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-3xl md:text-4xl font-bold mt-2 mb-4"
            >
              Passionate Developer
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"
            />
          </div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card p-8 md:p-12"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Photo - taller aspect ratio for full body */}
              <div className="shrink-0">
                <div className="w-44 h-60 md:w-52 md:h-72 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-lg">
                  <img
                    src={profilePhoto}
                    alt="Shivam Gupta"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
                  Motivated Full Stack Developer with a strong command of the{" "}
                  <span className="text-foreground font-medium">MERN stack</span>{" "}
                  (MongoDB, Express.js, React.js, Node.js). Experienced in building{" "}
                  <span className="text-foreground font-medium">
                    responsive, user-facing web applications
                  </span>{" "}
                  and engineering{" "}
                  <span className="text-foreground font-medium">secure REST APIs</span>.
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-muted-foreground mt-4">
                  Eager to secure a Full Stack Internship to contribute to{" "}
                  <span className="text-foreground font-medium">scalable web solutions</span>,
                  optimize frontend performance, and write{" "}
                  <span className="text-foreground font-medium">clean, maintainable code</span>.
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">10+</div>
                <div className="text-sm text-muted-foreground mt-1">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold gradient-text">MERN</div>
                <div className="text-sm text-muted-foreground mt-1">Stack</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
