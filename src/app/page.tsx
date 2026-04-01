import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoGrid from "@/components/VideoGrid";
import CaseStudies from "@/components/CaseStudies";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import Hoodtorials from "@/components/Hoodtorials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <VideoGrid />
      <CaseStudies />
      <Team />
      <Testimonials />
      <Hoodtorials />
      <Contact />
      <Footer />
    </main>
  );
}
