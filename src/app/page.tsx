import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Signature from "@/components/Signature";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import InstagramFeed from "@/components/InstagramFeed";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Kanonska adresa početne + veza ka engleskoj verziji.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { sr: "/", en: "/en/" },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Signature />
        <About />
        <Menu />
        <Gallery />
        <InstagramFeed />
        <Faq />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
