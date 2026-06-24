import Navbar from "@/components/Navbar";
import TerminalHero from "@/components/TerminalHero";
import AboutSection from "@/components/AboutSection";
import SkillsGrid from "@/components/SkillsGrid";
import ProjectCaseStudies from "@/components/ProjectCaseStudies";
import ServicesSection from "@/components/ServicesSection";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <TerminalHero />
        <AboutSection />
        <SkillsGrid />
        <ProjectCaseStudies />
        <ServicesSection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}


