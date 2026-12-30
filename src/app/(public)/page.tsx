import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <NavBar />

      <main>
        {/* Portfolio sections go here */}
        <Hero />
      </main>
      <Footer />  
    </>
  );
}