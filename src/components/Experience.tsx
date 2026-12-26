import { useRef } from 'react';
import { ArrowRight, BriefcaseBusiness, Check, Database, FileBarChart2, Play, RefreshCw } from 'lucide-react';
import { gsap } from 'gsap';
import { businessFlow, experienceHighlights } from '../data/portfolio';

const flowIcons = [BriefcaseBusiness, FileBarChart2, RefreshCw, Database, FileBarChart2, Check];

export default function Experience() {
  const flowRef = useRef<HTMLDivElement>(null);
  const animateFlow = () => {
    if (!flowRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nodes = flowRef.current.querySelectorAll('.flow-node');
    gsap.killTweensOf(nodes);
    gsap.fromTo(nodes,
      { opacity: 0.42, y: 7, boxShadow: '0 0 0 rgba(0,217,255,0)' },
      { opacity: 1, y: 0, boxShadow: '0 0 18px rgba(0,217,255,.18)', duration: 0.28, stagger: 0.14, repeat: 1, yoyo: true, ease: 'power2.out' },
    );
  };
  return (
    <section className="section section-experience" id="experience" aria-labelledby="experience-title">
      <div className="section-kicker"><span>03 / SOFTWARE ENGINEERING</span><span>DEC 2025 — JUN 2026</span></div>
      <div className="experience-top">
        <div><p className="eyebrow">TURNING BUSINESS NEEDS INTO SYSTEMS</p><h2 id="experience-title">Building Software<br /><em>That Solves Real Problems.</em></h2></div>
        <div className="experience-role"><span className="role-icon"><BriefcaseBusiness size={18} /></span><div><b>Junior Python / Django Developer</b><span>December 2025 — June 2026</span></div></div>
      </div>
      <div className="experience-content">
        <div className="experience-facts">
          <div className="facts-top"><span>FIELD NOTES / ERP IMPLEMENTATION</span><span>01—09</span></div>
          <ul>{experienceHighlights.map((line) => <li key={line}><span className="fact-check"><Check size={12} /></span><span>{line}</span></li>)}</ul>
        </div>
        <div className="workflow-panel">
          <div className="workflow-header"><div><span className="eyebrow">FROM REQUIREMENT TO ROLLOUT</span><h3>Business flow</h3></div><button className="icon-text-button" type="button" onClick={animateFlow}><Play size={13} fill="currentColor" /> PLAY FLOW</button></div>
          <div className="workflow-track" ref={flowRef} aria-label="Client requirements to implementation process">
            {businessFlow.map((step, index) => {
              const Icon = flowIcons[index];
              return <div className="flow-node-wrap" key={step}><div className="flow-node"><Icon size={16} /><span>{step}</span></div>{index < businessFlow.length - 1 && <ArrowRight className="flow-arrow" size={15} aria-hidden="true" />}</div>;
            })}
          </div>
          <div className="workflow-foot"><span>PROCESS / ERP AUTOMATION</span><span>LEAD <i /> QUOTATION <i /> SALES</span></div>
        </div>
      </div>
    </section>
  );
}
