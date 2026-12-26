import { motion } from 'framer-motion';
import { ArrowDownRight, BookOpen, Code2, GraduationCap, Sparkles } from 'lucide-react';
import { milestones, profile } from '../data/portfolio';

const icons = [BookOpen, Code2, Code2, Sparkles];

export default function About() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-title">
      <div className="section-kicker"><span>01 / THE DEVELOPER</span><span>ABOUT</span></div>
      <div className="about-layout">
        <div className="about-heading">
          <p className="eyebrow">THE PERSON BEHIND THE SYSTEM</p>
          <h2 id="about-title">Beyond Code.<br /><em>Into Intelligence.</em></h2>
          <p className="about-lede">Practical software foundations. A curious mind for what comes next.</p>
          <div className="about-coordinate"><span>PROFILE / PD-01</span><span>TIRUPPUR / TAMIL NADU / INDIA</span></div>
        </div>
        <div className="about-body">
          {profile.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a href="#experience" className="text-link">EXPLORE THE JOURNEY <ArrowDownRight size={15} /></a>
        </div>
      </div>
      <div className="timeline-block">
        <div className="timeline-heading"><div><span className="eyebrow">A PATH BUILT STEP BY STEP</span><h3>Career signals<span className="accent-period">.</span></h3></div><span className="timeline-count">04 / MILESTONES</span></div>
        <div className="milestone-track">
          {milestones.map((item, index) => {
            const Icon = icons[index] || GraduationCap;
            return (
              <motion.article key={item.date} className="milestone-card" initial={{ opacity: 1, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: index * 0.08 }}>
                <div className="milestone-node"><Icon size={16} /></div>
                <span className="milestone-date">{item.date}</span>
                <h4>{item.label}</h4>
                <p>{item.detail}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
