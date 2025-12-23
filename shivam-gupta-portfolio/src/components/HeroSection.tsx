import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, ArrowDown } from "lucide-react";
import FloatingShapes from "./FloatingShapes";
import profilePhoto from "@/assets/profile-photo.jpg";

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <FloatingShapes />

      <div className="container-max section-padding relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Profile Photo with 3D Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="relative shrink-0 perspective-1000"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <motion.div 
                className="relative"
                animate={{
                  rotateY: mousePosition.x,
                  rotateX: -mousePosition.y,
                }}
                transition={{ type: "spring", stiffness: 150, damping: 15 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Glow effect behind image */}
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-3xl blur-2xl opacity-60 animate-pulse-glow" />
                
                {/* Main image container - taller aspect ratio for full body */}
                <div className="relative w-56 h-72 md:w-72 md:h-96 lg:w-80 lg:h-[28rem] rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl bg-gradient-to-br from-card to-secondary">
                  <img
                    src={profilePhoto}
                    alt="Shivam Gupta"
                    className="w-full h-full object-cover object-center"
                  />
                  
                  {/* Overlay gradient for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                </div>

                {/* 3D decorative layers */}
                <motion.div 
                  className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-primary/40 -z-10"
                  style={{ transform: "translateZ(-20px)" }}
                />
                <motion.div 
                  className="absolute -bottom-6 -right-6 w-full h-full rounded-2xl border border-accent/30 -z-20"
                  style={{ transform: "translateZ(-40px)" }}
                />
                <motion.div 
                  className="absolute -bottom-9 -right-9 w-full h-full rounded-2xl bg-primary/5 -z-30"
                  style={{ transform: "translateZ(-60px)" }}
                />

                {/* Floating accent elements */}
                <motion.div
                  className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent"
                  animate={{ y: [-5, 5, -5], rotate: [0, 180, 360] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: "translateZ(30px)" }}
                />
                <motion.div
                  className="absolute -bottom-2 -left-6 w-4 h-4 rounded-full bg-accent/60"
                  animate={{ y: [5, -5, 5], scale: [1, 1.2, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  style={{ transform: "translateZ(20px)" }}
                />
                <motion.div
                  className="absolute top-1/3 -right-6 w-3 h-12 rounded-full bg-gradient-to-b from-primary/50 to-transparent"
                  animate={{ scaleY: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: "translateZ(25px)" }}
                />
              </motion.div>
            </motion.div>

            {/* Content */}
            <div className="text-center lg:text-left flex-1">
              {/* Greeting */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-4"
              >
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 shadow-lg shadow-primary/5">
                  Full Stack Developer
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 tracking-tight"
              >
                Hi, I'm{" "}
                <span className="gradient-text">Shivam Gupta</span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              >
                Motivated Full Stack Developer with a strong command of the{" "}
                <span className="text-foreground font-medium">MERN stack</span>. 
                Experienced in building responsive, user-facing web applications and 
                engineering secure REST APIs.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
              >
                <Button variant="hero" size="lg" asChild>
                  <a href="#projects">
                    View Projects
                    <ArrowDown className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="heroOutline" size="lg" asChild>
                  <a href="/Shivam_Gupta_Resume.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
            >
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1 h-2 rounded-full bg-primary"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
