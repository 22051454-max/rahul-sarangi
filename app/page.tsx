import About from "@/components/About";
import Awards from "@/components/Awards";
import Chatbot from "@/components/Chatbot";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Now from "@/components/Now";
import Roots from "@/components/Roots";
import Watch from "@/components/Watch";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <main>
        <About />
        <Now />
        <Watch />
        <Experience />
        <Awards />
        <Roots />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
