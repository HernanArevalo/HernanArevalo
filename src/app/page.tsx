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
          <div className="band-gray">
            <Projects />
          </div>
          <div className="band-black">
            <Services />
          </div>
          <div className="band-gray">
            <Experience />
          </div>
          <div className="band-black">
            <About />
          </div>
          <div className="band-gray pt-20">
            <AnimText text={'My Skills'} />
            <Skills />
          </div>
          <div className="band-black">
            <Learning />
          </div>
        </main>
        <div className="band-gray">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
