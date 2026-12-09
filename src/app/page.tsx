import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Projects from "@/components/Projects/Projects";
import Skills from "@/components/Skills/Skills";
import Experience from "@/components/Experience/Experience";
import Resume from "@/components/Resume/Resume";
import BlogPreview from "@/components/BlogPreview/BlogPreview";
import Contact from "@/components/Contact/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Resume />
      <BlogPreview />
      <Contact />
    </main>
  );
}
