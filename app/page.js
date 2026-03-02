import { projectsData } from "@/utils/data/projects-data";
import AboutSection from "./components/homepage/about";
import ProjectsSection from "./components/homepage/projects-section";
import ContactSection from "./components/homepage/contact";
import Education from "./components/homepage/education";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Skills from "./components/homepage/skills";

export default function Home() {

  return (
    <div suppressHydrationWarning >
      <HeroSection />
      <AboutSection />
      <Experience />
      <Skills />
      <Education />
      <ProjectsSection projects={projectsData} />
      <ContactSection />
    </div>
  )
};