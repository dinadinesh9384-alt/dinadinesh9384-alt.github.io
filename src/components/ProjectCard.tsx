import { ArrowUpRight, Braces, CircleDot, ExternalLink, Layers3 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { projects } from '../data/portfolio';

type Project = (typeof projects)[number];

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`project-art project-art-${project.visual}`} aria-hidden="true">
      <div className="art-label"><span>CONCEPT DIAGRAM / {project.number}</span><span><CircleDot size={10} /> SYSTEM MAP</span></div>
      {project.visual === 'codewise' && (
        <div className="cw-visual">
          <svg viewBox="0 0 420 190" fill="none" className="cw-svg" aria-hidden="true">
            <defs>
              <linearGradient id="cw-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00d9ff" stopOpacity=".75" />
                <stop offset="50%" stopColor="#4285ff" stopOpacity=".85" />
                <stop offset="100%" stopColor="#8257ff" stopOpacity=".8" />
              </linearGradient>
              <radialGradient id="cw-hub-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00d9ff" stopOpacity=".28" />
                <stop offset="100%" stopColor="#00d9ff" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Input: Repository / Source Code Window */}
            <rect x="14" y="48" width="90" height="94" rx="8" fill="#0b1324" stroke="#2d4a78" strokeWidth="1.2" />
            <rect x="14" y="48" width="90" height="20" rx="8" fill="#101b32" />
            <circle cx="26" cy="58" r="2.2" fill="#fa6d74" />
            <circle cx="34" cy="58" r="2.2" fill="#e5b461" />
            <circle cx="42" cy="58" r="2.2" fill="#70d6a6" />
            <text x="24" y="88" fill="#00d9ff" fontFamily="JetBrains Mono, monospace" fontSize="11">{'{'}</text>
            <rect x="36" y="81" width="38" height="4" rx="2" fill="#4285ff" fillOpacity=".75" />
            <rect x="36" y="92" width="52" height="4" rx="2" fill="#8fa8d4" fillOpacity=".45" />
            <rect x="36" y="103" width="30" height="4" rx="2" fill="#8257ff" fillOpacity=".65" />
            <rect x="36" y="114" width="46" height="4" rx="2" fill="#8fa8d4" fillOpacity=".35" />
            <text x="86" y="130" fill="#00d9ff" fontFamily="JetBrains Mono, monospace" fontSize="11">{'}'}</text>

            {/* Flow: Input -> Central Hub */}
            <path d="M104 95 H176" stroke="url(#cw-line)" strokeWidth="1.4" strokeDasharray="4 3" />
            <path d="M170 90 L177 95 L170 100" stroke="#4285ff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            {/* Ambient Hub Glow */}
            <circle cx="210" cy="95" r="56" fill="url(#cw-hub-glow)" />

            {/* Spokes: Hub <-> 6 Agent Nodes */}
            <g stroke="#4285ff" strokeOpacity=".55" strokeWidth="1.1">
              <line x1="210" y1="95" x2="178" y2="42" />
              <line x1="210" y1="95" x2="242" y2="42" />
              <line x1="210" y1="95" x2="164" y2="128" />
              <line x1="210" y1="95" x2="210" y2="152" />
              <line x1="210" y1="95" x2="256" y2="128" />
              <line x1="210" y1="95" x2="210" y2="30" />
            </g>

            {/* Satellite Agent Nodes */}
            <g>
              <circle cx="210" cy="30" r="8" fill="#0d172c" stroke="#00d9ff" strokeWidth="1.2" />
              <circle cx="210" cy="30" r="2.6" fill="#00d9ff" />

              <circle cx="178" cy="42" r="7.5" fill="#0d172c" stroke="#4285ff" strokeWidth="1.2" />
              <circle cx="178" cy="42" r="2.4" fill="#70a6ff" />

              <circle cx="242" cy="42" r="7.5" fill="#0d172c" stroke="#8257ff" strokeWidth="1.2" />
              <circle cx="242" cy="42" r="2.4" fill="#b899ff" />

              <circle cx="164" cy="128" r="7.5" fill="#0d172c" stroke="#8257ff" strokeWidth="1.2" />
              <circle cx="164" cy="128" r="2.4" fill="#b899ff" />

              <circle cx="210" cy="152" r="8" fill="#0d172c" stroke="#00d9ff" strokeWidth="1.2" />
              <circle cx="210" cy="152" r="2.6" fill="#00d9ff" />

              <circle cx="256" cy="128" r="7.5" fill="#0d172c" stroke="#4285ff" strokeWidth="1.2" />
              <circle cx="256" cy="128" r="2.4" fill="#70a6ff" />
            </g>

            {/* Central Orchestration Hub */}
            <circle cx="210" cy="95" r="22" fill="#091529" stroke="#00d9ff" strokeWidth="1.5" />
            <circle cx="210" cy="95" r="14" fill="#102546" stroke="#8257ff" strokeWidth="1" strokeDasharray="3 2" />
            <circle cx="210" cy="95" r="4" fill="#bdf6ff" />

            {/* Flow: Hub -> Output */}
            <path d="M236 95 H310" stroke="url(#cw-line)" strokeWidth="1.4" strokeDasharray="4 3" />
            <path d="M304 90 L311 95 L304 100" stroke="#8257ff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

            {/* Output: Code Intelligence / Insights Report */}
            <rect x="316" y="48" width="90" height="94" rx="8" fill="#0b1324" stroke="#4f3e82" strokeWidth="1.2" />
            <rect x="328" y="62" width="18" height="18" rx="4" fill="#172f38" stroke="#7fe4c0" strokeWidth="1" />
            <path d="M333 71 L336 74 L342 67" stroke="#7fe4c0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="352" y="65" width="40" height="4" rx="2" fill="#dce6f7" fillOpacity=".8" />
            <rect x="352" y="73" width="26" height="3.5" rx="1.75" fill="#7fe4c0" fillOpacity=".55" />
            <rect x="328" y="94" width="66" height="5" rx="2.5" fill="#16223c" />
            <rect x="328" y="94" width="52" height="5" rx="2.5" fill="#00d9ff" fillOpacity=".75" />
            <rect x="328" y="108" width="66" height="5" rx="2.5" fill="#16223c" />
            <rect x="328" y="108" width="40" height="5" rx="2.5" fill="#4285ff" fillOpacity=".8" />
            <rect x="328" y="122" width="66" height="5" rx="2.5" fill="#16223c" />
            <rect x="328" y="122" width="60" height="5" rx="2.5" fill="#8257ff" fillOpacity=".8" />
          </svg>
        </div>
      )}
      {project.visual === 'myfintrack' && (
        <div className="cw-visual">
          <svg viewBox="0 0 420 190" fill="none" className="cw-svg" aria-hidden="true">
            {/* Left: Income & Expense Nodes */}
            <rect x="18" y="42" width="84" height="44" rx="8" fill="#091322" stroke="#234f46" strokeWidth="1.2" />
            <circle cx="38" cy="64" r="10" fill="#102b27" />
            <path d="M38 68 V60 M35 63 L38 60 L41 63" stroke="#7fe4c0" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="56" y="61" fill="#7fe4c0" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">+₹</text>
            <rect x="56" y="68" width="32" height="3.5" rx="1.75" fill="#7fe4c0" fillOpacity=".4" />

            <rect x="18" y="104" width="84" height="44" rx="8" fill="#091322" stroke="#2d3b54" strokeWidth="1.2" />
            <circle cx="38" cy="126" r="10" fill="#1a2234" />
            <path d="M38 122 V130 M35 127 L38 130 L41 127" stroke="#9db2d4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="56" y="123" fill="#b7c8e2" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">−₹</text>
            <rect x="56" y="130" width="28" height="3.5" rx="1.75" fill="#7089ad" fillOpacity=".45" />

            {/* Connectors: Left -> Phone */}
            <path d="M102 64 H136 L154 82" stroke="#7fe4c0" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M102 126 H136 L154 108" stroke="#6481ad" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 3" />

            {/* Center: Android Smartphone Dashboard */}
            <rect x="156" y="14" width="108" height="162" rx="16" fill="#070d18" stroke="#2e4a52" strokeWidth="1.5" />
            <rect x="196" y="21" width="28" height="3" rx="1.5" fill="#26384d" />

            {/* Screen balance card */}
            <rect x="166" y="32" width="88" height="34" rx="6" fill="#0d1e24" stroke="#245348" strokeWidth="1" />
            <text x="174" y="47" fill="#7fe4c0" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">₹ •••••</text>
            <rect x="174" y="53" width="44" height="3.5" rx="1.75" fill="#7fe4c0" fillOpacity=".45" />
            <circle cx="242" cy="49" r="5" fill="#173a32" stroke="#7fe4c0" strokeWidth=".9" />

            {/* Mini bar chart */}
            <rect x="166" y="74" width="88" height="40" rx="6" fill="#0b1424" stroke="#1e2d44" strokeWidth="1" />
            <rect x="176" y="96" width="8" height="12" rx="2" fill="#3b5274" />
            <rect x="190" y="88" width="8" height="20" rx="2" fill="#4f9e8d" />
            <rect x="204" y="82" width="8" height="26" rx="2" fill="#7fe4c0" />
            <rect x="218" y="92" width="8" height="16" rx="2" fill="#4f9e8d" />
            <rect x="232" y="86" width="8" height="22" rx="2" fill="#7fe4c0" fillOpacity=".8" />

            {/* Compact transaction list */}
            <g>
              <rect x="166" y="122" width="88" height="18" rx="4" fill="#0b1424" />
              <circle cx="175" cy="131" r="3" fill="#7fe4c0" />
              <rect x="183" y="129.5" width="34" height="3" rx="1.5" fill="#8ea4c8" fillOpacity=".6" />
              <rect x="230" y="129.5" width="16" height="3" rx="1.5" fill="#7fe4c0" fillOpacity=".75" />

              <rect x="166" y="144" width="88" height="18" rx="4" fill="#0b1424" />
              <circle cx="175" cy="153" r="3" fill="#5e79a3" />
              <rect x="183" y="151.5" width="38" height="3" rx="1.5" fill="#8ea4c8" fillOpacity=".45" />
              <rect x="232" y="151.5" width="14" height="3" rx="1.5" fill="#9db2d4" fillOpacity=".65" />
            </g>

            {/* Connectors: Phone -> Right */}
            <path d="M266 82 L284 64 H318" stroke="#6481ad" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M266 108 L284 126 H318" stroke="#7fe4c0" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="3 3" />

            {/* Right: Accounts & Budget Progress */}
            <rect x="318" y="42" width="84" height="44" rx="8" fill="#091322" stroke="#2d3b54" strokeWidth="1.2" />
            <rect x="328" y="53" width="22" height="14" rx="3" fill="#132238" stroke="#6481ad" strokeWidth="1" />
            <rect x="331" y="57" width="6" height="4" rx="1" fill="#7fe4c0" fillOpacity=".75" />
            <rect x="357" y="56" width="32" height="3.5" rx="1.75" fill="#b7c8e2" fillOpacity=".55" />
            <rect x="357" y="64" width="22" height="3" rx="1.5" fill="#6481ad" fillOpacity=".45" />
            <rect x="328" y="75" width="62" height="3" rx="1.5" fill="#1b2b42" />
            <rect x="328" y="75" width="44" height="3" rx="1.5" fill="#7fe4c0" fillOpacity=".75" />

            <rect x="318" y="104" width="84" height="44" rx="8" fill="#091322" stroke="#234f46" strokeWidth="1.2" />
            <circle cx="342" cy="126" r="12" stroke="#1b3036" strokeWidth="3" />
            <path d="M342 114 A12 12 0 1 1 331.6 132" stroke="#7fe4c0" strokeWidth="3" strokeLinecap="round" />
            <rect x="361" y="119" width="29" height="3.5" rx="1.75" fill="#dce8f8" fillOpacity=".7" />
            <rect x="361" y="127" width="20" height="3.5" rx="1.75" fill="#7fe4c0" fillOpacity=".6" />
          </svg>
        </div>
      )}
      {project.visual === 'commerce' && <div className="commerce-art"><div className="commerce-window"><span>COMMERCE / FLOW</span><b>Lead → Quotation → Sales</b><div className="commerce-lines"><i /><i /><i /></div><div className="commerce-stats"><span>PRODUCTS</span><span>ORDERS</span><span>SUPPORT</span></div></div><div className="art-orbit orb-commerce" /><div className="art-square sq-a" /><div className="art-square sq-b" /></div>}
      {project.visual === 'books' && <div className="book-art"><div className="book-glow" /><div className="book-stack"><i /><i /><i /><i /><b>READ<br />MORE</b></div><div className="book-node">AI<br />DISCOVERY</div><div className="book-path path-a" /><div className="book-path path-b" /></div>}
      {project.visual === 'sketch' && <div className="sketch-art"><div className="sketch-canvas"><svg viewBox="0 0 280 180" fill="none"><path d="M85 120c-20-16-22-52-3-72 16-18 43-16 56 3 4-27 44-31 60-12 16 19 4 39-4 53 27-8 54 13 48 38-5 23-38 30-63 17-20 22-69 14-94-27Z" stroke="#91edff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="210" cy="56" r="4" fill="#00d9ff"/><path d="M210 56 242 28m-32 28 24 20" stroke="#4285ff" strokeDasharray="3 5" /></svg><span>CANVAS / INPUT</span></div><div className="sketch-result"><SparkleDot /><span>MODEL OUTPUT</span><b>?</b></div></div>}
      {project.visual === 'rag' && <div className="rag-art"><div className="rag-art-source">PDF<br /><b>01</b></div><div className="rag-art-steps"><span>CHUNK</span><i /><span>EMBED</span><i /><span>RETRIEVE</span></div><div className="rag-art-vector"><b /><b /><b /><b /><b /><b /><b /><b /><b /></div><div className="rag-art-response">GROUNDED<br /><b>ANSWER</b><i>source ↗</i></div></div>}
      {project.visual === 'erp' && <div className="erp-art"><div className="erp-pipe"><span>LEAD</span><i /><span>QUOTE</span><i /><span>SALE</span></div><div className="erp-report"><div className="report-head"><i /><i /><i /></div><div className="report-bars"><b /><b /><b /><b /><b /></div><span>OPERATIONAL REPORT</span></div><div className="erp-cross">×</div></div>}
      <div className="art-foot"><span><Layers3 size={12} /> {project.label.toUpperCase()}</span><span>ILLUSTRATIVE</span></div>
    </div>
  );
}

function SparkleDot() {
  return <span className="sparkle-dot" aria-hidden="true"><Braces size={16} /></span>;
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article className={`project-card ${index % 2 ? 'project-card-reverse' : ''}`} initial={{ opacity: 1, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}>
      <ProjectVisual project={project} />
      <div className="project-copy">
        <div className="project-index"><span>PROJECT / {project.number}</span><span>{project.label}</span></div>
        <h3>{project.name}</h3>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <div className="project-features"><span className="micro-heading">FEATURES</span><ul>{project.features.map((feature) => <li key={feature}><span />{feature}</li>)}</ul></div>
        <div className="project-stack-label">STACK / TECHNOLOGIES</div>
        <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        {project.github ? <a href={project.github} target="_blank" rel="noreferrer" className="project-link">VIEW GITHUB REPOSITORY <ArrowUpRight size={14} /></a> : <span className="project-link project-link-muted"><ExternalLink size={13} /> REPOSITORY NOT PROVIDED</span>}
      </div>
    </motion.article>
  );
}
