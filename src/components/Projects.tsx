import { Sparkles } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-title">
      <div className="section-kicker"><span>04 / ENGINEERING WORK</span><span>{String(projects.length).padStart(2, '0')} PROJECTS</span></div>
      <div className="projects-heading"><div><p className="eyebrow">{String(projects.length).padStart(2, '0')} SYSTEMS, ONE ITERATIVE PRACTICE</p><h2 id="projects-title">From Ideas<br /><em>To Working Applications.</em></h2></div><div className="projects-note"><Sparkles size={15} /><span>SOFTWARE SYSTEMS<br />MEET INTELLIGENT IDEAS</span></div></div>
      <div className="projects-list">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
    </section>
  );
}
