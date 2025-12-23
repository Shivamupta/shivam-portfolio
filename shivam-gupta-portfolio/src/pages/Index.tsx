import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Shivam Gupta | Full Stack Developer - MERN Stack</title>
        <meta
          name="description"
          content="Shivam Gupta - Motivated Full Stack Developer with expertise in MERN stack (MongoDB, Express.js, React.js, Node.js). Building responsive web applications and secure REST APIs."
        />
        <meta
          name="keywords"
          content="Shivam Gupta, Full Stack Developer, MERN Stack, React.js, Node.js, MongoDB, Web Developer, Portfolio"
        />
        <meta name="author" content="Shivam Gupta" />
        <link rel="canonical" href="https://shivamgupta.dev" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Shivam Gupta | Full Stack Developer" />
        <meta
          property="og:description"
          content="Motivated Full Stack Developer with expertise in MERN stack. Building responsive web applications and secure REST APIs."
        />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shivam Gupta | Full Stack Developer" />
        <meta
          name="twitter:description"
          content="Motivated Full Stack Developer with expertise in MERN stack."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
