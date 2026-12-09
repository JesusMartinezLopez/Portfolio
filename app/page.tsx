import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { About, Education, Experience, Skills } from "@/components/sections/Profile";
import { Projects } from "@/components/sections/Projects";
import { Specialties } from "@/components/sections/Specialties";
import { RevealOnScroll } from "@/components/ui/AnimationControls";
import { canonical, personSchema } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: canonical("/") } };

export default function Home() {
  return (
    <main id="contenido" tabIndex={-1}>
      <Hero />
      <Specialties />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
      <RevealOnScroll />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
