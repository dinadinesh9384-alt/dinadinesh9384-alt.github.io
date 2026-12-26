import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import IntelligenceLab from './components/IntelligenceLab';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Demonstrations from './components/Demonstrations';
import SkillsEducation from './components/SkillsEducation';
import Contact from './components/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <IntelligenceLab />
          <Experience />
          <Projects />
          <Demonstrations />
          <SkillsEducation />
          <Contact />
        </main>
      </>
    </MotionConfig>
  );
}
