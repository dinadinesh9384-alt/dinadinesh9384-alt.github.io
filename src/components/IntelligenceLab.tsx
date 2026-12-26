import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Braces, BrainCircuit, CircleDot, Database, GitBranch, Network, Sparkles, Waypoints, Zap } from 'lucide-react';
import { aiTopics, generativeAiTopic } from '../data/portfolio';

const nodePositions = [
  { x: 50, y: 12 }, { x: 82, y: 30 }, { x: 82, y: 70 },
  { x: 50, y: 88 }, { x: 18, y: 70 }, { x: 18, y: 30 },
];
const nodeIcons = [BrainCircuit, Database, Waypoints, Network, GitBranch, Braces];

function KnowledgeGraph({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <div className="universe-graph" role="group" aria-label="Generative AI connected to six AI technologies">
      <svg className="graph-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodePositions.map((point, index) => <line key={index} x1="50" y1="50" x2={point.x} y2={point.y} className={selected === generativeAiTopic.id || selected === aiTopics[index].id ? 'wire-selected' : ''} />)}
        <circle cx="50" cy="50" r="33" />
      </svg>
      <button type="button" className={`graph-center ${selected === generativeAiTopic.id ? 'is-selected' : ''}`} onClick={() => onSelect(generativeAiTopic.id)} aria-label="Explore Generative AI fundamentals" aria-pressed={selected === generativeAiTopic.id}><span className="center-pulse" /><BrainCircuit size={20} /><span>GENERATIVE<br />AI</span></button>
      {aiTopics.map((topic, index) => {
        const Icon = nodeIcons[index];
        const point = nodePositions[index];
        return <button key={topic.id} type="button" className={`graph-node ${selected === topic.id ? 'is-selected' : ''}`} style={{ left: `${point.x}%`, top: `${point.y}%` }} onClick={() => onSelect(topic.id)} aria-pressed={selected === topic.id} aria-label={`Explore ${topic.name}`}>
          <Icon size={16} /><span>{topic.name}</span><i />
        </button>;
      })}
      <span className="graph-caption">MODEL SYSTEM / COMPONENT MAP</span>
    </div>
  );
}

export default function IntelligenceLab() {
  const [selected, setSelected] = useState(generativeAiTopic.id);
  const topic = selected === generativeAiTopic.id ? generativeAiTopic : aiTopics.find((item) => item.id === selected) ?? aiTopics[1];
  return (
    <section className="section section-universe" id="ai-universe" aria-labelledby="universe-title">
      <div className="universe-backdrop" aria-hidden="true" />
      <div className="section-kicker"><span>02 / THE INTELLIGENCE LAB</span><span>INTERACTIVE KNOWLEDGE MAP</span></div>
      <div className="universe-heading"><div><p className="eyebrow">MODELS · RETRIEVAL · TOOLS · AGENTS</p><h2 id="universe-title">Inside My AI<br /><em>Universe.</em></h2></div><p>Understanding how models, retrieval systems, tools, and intelligent agents work together.</p></div>
      <div className="universe-layout">
        <KnowledgeGraph selected={selected} onSelect={setSelected} />
        <AnimatePresence mode="wait">
          <motion.article className="topic-panel" key={topic.id} initial={{ opacity: 1, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -5 }} transition={{ duration: 0.22 }} aria-live="polite">
            <div className="topic-panel-head"><span>{topic.eyebrow}</span><span className="topic-state"><CircleDot size={11} /> STATIC CONCEPT</span></div>
            <h3>{topic.name}<span className="accent-period">.</span></h3>
            <p className="topic-summary">{topic.summary}</p>
            <p className="topic-detail">{topic.detail}</p>
            <div className="topic-workflow-label"><span>WORKFLOW / IDEA</span><ArrowDown size={14} /></div>
            <div className="topic-flow">
              {topic.workflow.map((step, index) => <span className="topic-flow-item" key={`${step}-${index}`}>{step}{index < topic.workflow.length - 1 && <ArrowRight size={12} aria-hidden="true" />}</span>)}
            </div>
            <div className="topic-techs"><span>ASSOCIATED CONCEPTS</span><div>{topic.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
            <div className="topic-foot"><Sparkles size={13} /> HANDS-ON LEARNING & EXPLORATION</div>
          </motion.article>
        </AnimatePresence>
      </div>
      <div className="universe-disclaimer"><Zap size={13} /> CONCEPTUAL MAP / EDUCATIONAL CONTENT — NO LIVE MODEL CONNECTION</div>
    </section>
  );
}
