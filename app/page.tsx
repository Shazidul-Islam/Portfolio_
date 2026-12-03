import ScrollStack from "@/components/ScrollStack";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <ScrollStack>
        <Hero />
        <About />
        <Projects />
        <Achievements />
        <Skills />
        <Experience />
        <Contact />
      </ScrollStack>
    </>
  );
}
