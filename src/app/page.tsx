import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import BrandShowcase from "@/components/sections/BrandShowcase";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import SelectedWork from "@/components/sections/SelectedWork";
import Process from "@/components/sections/Process";
import FinalCTA from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandShowcase />
        <About />
        <Services />
        <WhyUs />
        <SelectedWork />
        <Process />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
