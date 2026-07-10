
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Roadmap from "@/components/Roadmap";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#050505] text-white">
        <ScrollProgress />
        <MouseGlow />
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Gallery />
      <Roadmap />
      <FAQ />
      <Footer />
    </main>
  );
}