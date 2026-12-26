import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Braces, Code2, Mail, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data/portfolio';

const NeuralScene = lazy(() => import('./NeuralScene'));
const techLabels = ['PYTHON', 'DJANGO', 'LLMs', 'RAG', 'LANGCHAIN', 'MCP', 'AGENTIC AI'];

class SceneErrorBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function isCapableOf3D() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.matchMedia('(max-width: 760px)').matches) return false;
  if ('hardwareConcurrency' in navigator && navigator.hardwareConcurrency <= 4) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function FallbackSphere() {
  return (
    <div className="fallback-sphere" aria-hidden="true">
      <div className="sphere-halo halo-one" /><div className="sphere-halo halo-two" />
      <svg viewBox="0 0 500 500" className="sphere-lines" fill="none">
        <g stroke="url(#signal)" strokeOpacity=".64" strokeWidth="1.1">
          <path d="M110 180 178 124 234 164 300 102 368 166 329 230 390 288 318 342 252 310 184 370 126 310 170 248 110 180Z" />
          <path d="m178 124 44 109 78-131-33 132 101-68-68 94 90 28-106-9-66 61-6-106-82 77 37-95-57-66Zm44 109 79 1m-79-1 4-69m75 70 43-31m-43 31 16 91m-95-91-40-63m40 63-44 62m123-93 16-69" />
        </g>
        <defs><linearGradient id="signal" x1="92" y1="103" x2="404" y2="380" gradientUnits="userSpaceOnUse"><stop stopColor="#00D9FF"/><stop offset=".55" stopColor="#4285FF"/><stop offset="1" stopColor="#8257FF"/></linearGradient></defs>
        {[ [110,180],[178,124],[222,233],[234,164],[300,102],[300,233],[368,166],[329,230],[390,288],[318,342],[252,310],[184,370],[126,310],[170,248] ].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={i % 4 === 0 ? 4 : 2.6} fill={i % 3 === 0 ? '#00D9FF' : '#6D8FFF'} />)}
      </svg>
      <div className="sphere-core"><span>INTELLIGENCE<br />IN MOTION</span><b /></div>
      <div className="orbit orbit-a" /><div className="orbit orbit-b" />
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const sphereY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const sphereRotation = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const [webgl, setWebgl] = useState(false);
  useEffect(() => setWebgl(isCapableOf3D()), []);

  return (
    <section ref={heroRef} className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-noise" aria-hidden="true" />
      <div className="hero-copy">
        <motion.div className="system-status" initial={{ opacity: 1, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <span className="status-beacon" /> <span>SYSTEM ONLINE</span> <span className="status-separator">/</span> <span>PORTFOLIO ACTIVE</span>
        </motion.div>
        <motion.p className="hero-overline" initial={{ opacity: 1, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}>
          {profile.name.toUpperCase()} <span>·</span> PYTHON BACKEND DEVELOPER <span>·</span> GENERATIVE AI DEVELOPER
        </motion.p>
        <motion.h1 id="hero-title" initial={{ opacity: 1, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, delay: 0.14 }}>
          Engineering<br />Software<span className="accent-period">.</span><br /><em>Building</em><br /><em className="headline-signal">Intelligence.</em>
        </motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 1, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.26 }}>{profile.heroCopy}</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 1, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.34 }}>
          <a className="button button-primary" href="#projects">EXPLORE MY WORK <ArrowDownRight size={17} /></a>
          <a className="button button-quiet" href="/resume.pdf" download="P-Dinesh-Resume.pdf">VIEW RESUME <ArrowUpRight size={15} /></a>
          <a className="button button-quiet" href="#contact">CONTACT ME <Mail size={16} /></a>
        </motion.div>
        <div className="hero-proofline"><span><Braces size={14} /> PYTHON ENGINEERING</span><i /> <span><Sparkles size={14} /> APPLIED AI EXPLORATION</span></div>
      </div>

      <div className="hero-visual" aria-label="Abstract interactive neural network illustration">
        <div className="visual-index"><span>FIG. 01</span><span>NEURAL SYSTEM / 01</span></div>
        <motion.div className="sphere-stage" style={{ y: sphereY, rotate: sphereRotation }}>
          <FallbackSphere />
          {webgl && <Suspense fallback={null}><SceneErrorBoundary onError={() => setWebgl(false)}><NeuralScene /></SceneErrorBoundary></Suspense>}
          <div className="tech-orbit-labels" aria-hidden="true">
            {techLabels.map((label, index) => <span key={label} className={`tech-orbit-label label-${index + 1}`}>{label}</span>)}
          </div>
          <div className="terminal-card" aria-label="Python code sample">
            <div className="terminal-head"><span className="terminal-dots"><i /><i /><i /></span><span>intelligence.py</span><span className="terminal-live">SAMPLE <b /></span></div>
            <pre><code><span className="code-violet">class</span> <span className="code-cyan">Intelligence</span>:
  <span className="code-violet">def</span> <span className="code-cyan">__init__</span>(self):
    self.engine = <span className="code-green">"Python"</span>
    self.ai = <span className="code-green">"Generative AI"</span>
    self.tools = [<span className="code-green">"RAG"</span>,
                  <span className="code-green">"MCP"</span>,
                  <span className="code-green">"Agents"</span>]</code></pre>
          </div>
        </motion.div>
        <div className="visual-caption"><span>FIG. 01 / NEURAL NETWORK</span><span>MODE: EXPLORATION <i className="caption-pulse" /></span></div>
      </div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={14} /></a>
      <a href={profile.github} className="hero-github" target="_blank" rel="noreferrer"><Code2 size={14} /> <span>OPEN SOURCE, ALWAYS LEARNING</span></a>
    </section>
  );
}
