import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  ['Home', 'home'], ['About', 'about'], ['AI Universe', 'ai-universe'],
  ['Experience', 'experience'], ['Projects', 'projects'], ['Demos', 'demos'], ['Skills', 'skills'], ['Contact', 'contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.4] });
    links.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const close = () => setOpen(false);
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="brand-mark" href="#home" onClick={close} aria-label="P. Dinesh, home">
        <span className="brand-symbol" aria-hidden="true"><i /><i /><b /></span>
        <span className="brand-name">P. DINESH<span className="brand-dot">.</span></span>
      </a>
      <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={close}>
            {label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={close}>Let’s talk <ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
        {open ? <X size={19} /> : <Menu size={19} />}
      </button>
    </header>
  );
}
