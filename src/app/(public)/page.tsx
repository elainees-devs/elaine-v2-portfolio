import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import About from "@/components/sections/About";
import CompetitiveAdvantage from "@/components/sections/Advantage";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <NavBar />

      <main>
        {/* Portfolio sections go here */}
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Process /> 
        <CompetitiveAdvantage />  
        <Contact />
      </main>
      <Footer />  
    </>
  );
}