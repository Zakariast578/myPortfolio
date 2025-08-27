import React from "react";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import ExperienceEducation from "../components/ExperienceEducation";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <main>
      <Hero />
      <Skills />
      <Projects />
      <ExperienceEducation />
      <Contact />
      <Footer />
    </main>
  );
};

export default Home;
