import { ScrollProgress } from "@/components/shared";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ToolsStrip from "@/components/ToolsStrip";
import About from "@/components/About";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import CtaFinal from "@/components/CtaFinal";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <ToolsStrip />
        <About />
        <Process />
        <Services />
        <Projects />
        <Testimonials />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
