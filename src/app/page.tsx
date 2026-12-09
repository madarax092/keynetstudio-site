import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      {/* tabIndex -1 lets the skip link move focus into main reliably */}
      <main id="main" tabIndex={-1}>
        <Hero />
        <Reveal>
          <Projects projects={site.projects} />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </>
  );
}
