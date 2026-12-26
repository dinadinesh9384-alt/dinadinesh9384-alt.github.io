import { ArrowUpRight, Award, Code2, GraduationCap, Layers3 } from 'lucide-react';
import { coursework, education, skills } from '../data/portfolio';

export default function SkillsEducation() {
  return (
    <section className="section section-skills" id="skills" aria-labelledby="skills-title">
      <div className="section-kicker"><span>06 / TOOLKIT & FOUNDATIONS</span><span>SKILLS · EDUCATION</span></div>
      <div className="skills-heading"><div><p className="eyebrow">THE TOOLS I WORK WITH</p><h2 id="skills-title">A connected<br /><em>engineering toolkit.</em></h2></div><p>Practical development experience and growing exploration across software and AI systems.</p></div>
      <div className="skills-layout">
        <div className="skill-clusters">{skills.map((group) => <article className="skill-cluster" key={group.name}><div className="cluster-head"><span>{group.index}</span><h3>{group.name}</h3><ArrowUpRight size={13} /></div><div className="cluster-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
        <aside className="education-panel">
          <div className="education-panel-head"><div><span className="eyebrow">EDUCATION & CERTIFICATION</span><h3>Foundations.</h3></div><GraduationCap size={20} /></div>
          {education.map((item) => <article className="education-item" key={item.title}><span className="education-type">{item.type === 'EDUCATION' ? <GraduationCap size={13} /> : <Award size={13} />}{item.type}</span><h4>{item.title}</h4><p>{item.place}</p>{item.extra && <span className="education-extra">{item.extra}</span>}</article>)}
          <div className="coursework"><div><Code2 size={14} /><span>COURSEWORK</span></div><p>{coursework.join(' · ')}</p></div>
          <div className="education-signoff"><Layers3 size={13} /> LEARN · BUILD · REFINE</div>
        </aside>
      </div>
    </section>
  );
}
