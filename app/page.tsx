import Header from "@/components/ui/header/Header";
import AboutMe from "@/components/ui/sections/about/page";
import Contact from "@/components/ui/sections/contact/page";
import Experience from "@/components/ui/sections/experience/page";
import Footer from "@/components/ui/sections/footer/page";
import Hero from "@/components/ui/sections/hero/page";
import Projects from "@/components/ui/sections/projects/page";

export default function Home() {
  return (
    <main className="min-h-dvh">
      <Header />
      <Hero />
      <AboutMe />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
