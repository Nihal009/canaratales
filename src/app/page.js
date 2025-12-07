import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Destinations from "../components/Destinations";
import Features from "../components/Features";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import FixedWhatsApp from "../components/FixedWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-[#121212]">
      <Navbar />
      <Hero />
      <Stats />
      <Destinations />
      <Features />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
      <FixedWhatsApp />
    </main>
  );
}