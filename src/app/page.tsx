'use client';

import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/header/Header';
import CustomCursor from '@/components/shared/custom-cursor/custom-cursor';
import Hero from '@/components/home/hero/Hero';
import AnimText from '@/components/shared/parallaxtext/AnimText';
import Projects from '@/components/home/projects/Projects';
import Experience from '@/components/home/experience/Experience';
import About from '@/components/home/about/About';
import Skills from '@/components/home/skills/Skills';
import Services from '@/components/home/services/Services';
import Learning from '@/components/home/learning/Learning';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-x-hidden">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <AnimText text={'AI Automation Engineer'} />
          <Projects />
          <Services />
          <Experience />
          <About />
          <div className="pt-20">
            <AnimText text={'My Skills'} />
            <Skills />
          </div>
          <Learning />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
