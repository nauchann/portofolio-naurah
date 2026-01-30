'use client';

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);

  // Force dark mode on mount for the edgy theme
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // Optional: Only if we want to allow light mode, but edgy theme works best in dark.
    // For now, toggle class but components are mostly styled with dark backgrounds explicitly.
    document.documentElement.classList.toggle('dark');
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-white">
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
