import TopBar from "@/components/TopBar";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <TopBar />
      <Navigation />
      <Hero />
      <Services />
      <Testimonials />
      <MapSection />
      <Footer />
      <StickyBar />
    </main>
  );
}

