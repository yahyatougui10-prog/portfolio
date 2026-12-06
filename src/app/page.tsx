import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Backdrop from "@/components/Backdrop";
import BackToTop from "@/components/BackToTop";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Backdrop />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
