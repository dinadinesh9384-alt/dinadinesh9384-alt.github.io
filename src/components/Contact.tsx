import { ArrowDownToLine, ArrowUpRight, AtSign, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/portfolio';

export default function Contact() {
  return (
    <footer className="section section-contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-orbit" aria-hidden="true"><div /><div /><div /><span /></div>
      <div className="section-kicker"><span>07 / CONNECT</span><span>END OF TRANSMISSION</span></div>
      <div className="contact-content">
        <p className="eyebrow">IDEAS BECOME SYSTEMS</p>
        <motion.h2 id="contact-title" initial={{ opacity: 1, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Let's Build<br /><em>Something Intelligent.</em></motion.h2>
        <p className="contact-intro">{profile.contactCopy}</p>
        <a className="contact-main-link" href={`mailto:${profile.email}`}><span><Send size={16} /> START A CONVERSATION</span><ArrowUpRight size={20} /></a>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}><AtSign size={15} /><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={13} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><span className="social-mark">GH</span><span><small>GITHUB</small>dinadinesh9384-alt</span><ArrowUpRight size={13} /></a>
          <a href={`tel:${profile.phone}`}><Phone size={15} /><span><small>PHONE</small>{profile.phone}</span><ArrowUpRight size={13} /></a>
          <div><MapPin size={15} /><span><small>BASED IN</small>{profile.location}</span></div>
        </div>
        <a className="resume-footer" href="/resume.pdf" download="P-Dinesh-Resume.pdf"><ArrowDownToLine size={15} /> DOWNLOAD RESUME <span>PDF</span></a>
      </div>
      <div className="footer-bottom"><a href="#home" className="footer-brand"><span className="brand-symbol" aria-hidden="true"><i /><i /><b /></span>P. DINESH</a><span>SOFTWARE ENGINEERING × INTELLIGENT SYSTEMS</span><span>© 2026 · BUILT WITH CURIOSITY</span></div>
    </footer>
  );
}
