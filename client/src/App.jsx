
import { lazy } from "react";

import NavBar from "./components/navbar";
import LazySection from "./components/LazySection";
import Hero from "./sections/Hero";
import { Toaster } from "react-hot-toast";

const About = lazy(() => import("./sections/About"));
const Contact = lazy(() => import("./sections/Contact"));
const Experience = lazy(() => import("./sections/Experience"));
const Projects = lazy(() => import("./sections/Projects"));
const Skills = lazy(() => import("./sections/Skills"));

function App() {
  return (
    <>
      <Toaster position="top-center" />

      <NavBar />
      <Hero />

      <LazySection placeholderHeight="626px" id="about">
        <About />
      </LazySection>

      <LazySection placeholderHeight="675px" id="skills">
        <Skills />
      </LazySection>

      <LazySection placeholderHeight="728px" id="projects">
        <Projects />
      </LazySection>

      <LazySection placeholderHeight="716px" id="experience">
        <Experience />
      </LazySection>

      <LazySection placeholderHeight="791px" id="contact">
        <Contact />
      </LazySection>
    </>
  );
}

export default App;
