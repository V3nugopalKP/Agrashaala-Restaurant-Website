
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import PopularDishes from "./components/PopularDishes";
import Catering from "./components/Catering";
import Locations from "./components/Locations";
import Contact from "./components/Contact";
import Feedback from "./components/Feedback";
import CursorEffect from "./components/CursorEffect";

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll(".reveal-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
      }
    );

    sections.forEach((section) => {
      section.classList.add("animate-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CursorEffect />
      <Navbar />
      <Hero />
      <About />
      <PopularDishes />
      <Catering />
      <Locations />
      <Contact />
      <Feedback />
    </>
  );
}

export default App;
