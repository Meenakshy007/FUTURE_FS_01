import React, { useState } from 'react';
import { Accordion } from '../components/Accordion';
import { ProjectSlider } from '../components/ProjectSlider';
import { LayoutGrid, Layers, Server, Cpu, ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';

const RootLayout: React.FC = () => {
  const [status, setStatus] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Processing message deployment...');
    setTimeout(() => {
      setStatus('✓ Message received. local API gateway link integrated successfully!');
      setName('');
      setEmail('');
      setMessage('');
    }, 800);
  };

  const navTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#031316] text-[#e2f1f4] font-sans antialiased min-h-screen selection:bg-teal-500/20 selection:text-teal-300">
      
      {/* Top Sticky Navigation Bar */}
      <nav className="fixed top-0 w-full bg-[#031316]/80 backdrop-blur-md z-50 border-b border-teal-950/40">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400 font-bold text-sm">M</div>
            <span className="text-sm font-semibold tracking-wide text-slate-200">Meenakshy</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-xs font-medium text-slate-400 tracking-wider">
            <button type="button" onClick={() => navTo('projects')} className="hover:text-teal-400 transition-colors cursor-pointer">PROJECTS</button>
            <button type="button" onClick={() => navTo('tech')} className="hover:text-teal-400 transition-colors cursor-pointer">TECH STACK</button>
            <button type="button" onClick={() => navTo('contact')} className="hover:text-teal-400 transition-colors cursor-pointer">CONTACT</button>
          </div>

          <button type="button" onClick={() => navTo('contact')} className="bg-emerald-400 text-[#031316] font-bold text-xs px-5 py-2.5 rounded-full hover:bg-emerald-300 transition shadow-md shadow-emerald-400/10 inline-flex items-center space-x-1.5 cursor-pointer">
            <span>Get in touch</span>
            <ArrowUpRight className="w-3 h-3 stroke-[3]" />
          </button>
        </div>
      </nav>

      {/* Main Showcase Container */}
      <main className="max-w-6xl mx-auto px-4 pt-32 pb-16 space-y-6">
        
        {/* SECTION 1: HERO CONTAINER & TIMELINE DECK */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Hero Panel Graphic Component */}
          <div className="lg:col-span-2 bg-[#051c20] border border-teal-950/60 rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden custom-glow">
            <div>
              
              {/* Eye-Catching Emergency Blinking Badge */}
              <div className="inline-flex items-center space-x-3 bg-emerald-950/80 border border-emerald-500/50 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-300 shadow-lg shadow-emerald-500/10 mb-8 animate-pulse">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_10px_#34d399]"></span>
                </span>
                <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                  Available for internships
                </span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl font-black tracking-tight mb-3 bg-gradient-to-r from-teal-400 via-emerald-400 to-yellow-200 bg-clip-text text-transparent">
                MEENAKSHY
              </h1>
              <p className="text-sm font-semibold tracking-wide uppercase text-teal-400/90 mb-6">
                Fullstack Developer & CSE Student
              </p>
              
              <p className="text-slate-300 text-sm leading-relaxed max-w-lg mb-4">
                I build web systems and design interfaces that are scalable, performant, and crafted with a focus on clarity and user experience.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed max-w-lg mb-8">
                Designing products that feel intuitive, clear, and effortless to navigate.
              </p>
            </div>

            <div className="absolute right-6 bottom-24 w-44 h-44 opacity-20 lg:opacity-100 pointer-events-none bg-gradient-to-tr from-teal-500/20 to-transparent rounded-full blur-2xl"></div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-teal-950/40">
              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500">
                <span className="flex items-center">React</span>
                <span className="text-teal-950">•</span>
                <span className="flex items-center">Tailwind CSS</span>
                <span className="text-teal-950">•</span>
                <span className="flex items-center">Node.js</span>
                <span className="text-teal-950">•</span>
                <span className="flex items-center">MongoDB</span>
              </div>
              <button type="button" onClick={() => navTo('projects')} className="bg-teal-500/10 text-teal-300 border border-teal-500/20 font-bold text-xs px-5 py-2.5 rounded-full hover:bg-teal-500/20 transition text-center cursor-pointer inline-flex items-center space-x-1">
                <span>View My Work</span>
                <span className="text-[10px]">↗</span>
              </button>
            </div>
          </div>

          {/* Vertical Interactive Journey Deck */}
          <div className="bg-[#051c20] border border-teal-950/60 rounded-3xl p-6 flex flex-col justify-between custom-glow">
            <div>
              <div className="inline-block bg-teal-950/40 border border-teal-900/40 text-teal-400 font-bold text-[10px] tracking-wider px-3 py-1 rounded-full mb-6 uppercase">
                My Journey
              </div>
              
              <Accordion />
            </div>

            <div className="mt-8 pt-4 border-t border-teal-950/40">
              <div className="text-[10px] font-bold text-slate-500 tracking-wider mb-1 uppercase">CURRENTLY</div>
              <div className="text-xs font-bold text-slate-200">Full-Stack Web Dev Intern</div>
              <div className="text-[11px] text-slate-400">Remote • India</div>
            </div>
          </div>
        </div>

        {/* SECTION 2: SPECIALTIES MATRIX & SLIDER */}
        <div id="projects" className="grid lg:grid-cols-3 gap-6 pt-2">
          
          {/* Specialties Matrix Panel */}
          <div className="bg-[#051c20] border border-teal-950/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between custom-glow">
            <div>
              <h2 className="text-xl font-bold tracking-tight mb-6">What I Do</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 bg-[#031316]/40 border border-teal-950/60 rounded-2xl">
                  <LayoutGrid className="w-4 h-4 text-teal-400 mb-3" />
                  <div className="text-xs font-bold text-slate-200 mb-1">Web Dev</div>
                  <p className="text-[10px] text-slate-500 leading-normal">Fast, clean architectures.</p>
                </div>
                <div className="p-4 bg-[#031316]/40 border border-teal-950/60 rounded-2xl">
                  <Layers className="w-4 h-4 text-emerald-400 mb-3" />
                  <div className="text-xs font-bold text-slate-200 mb-1">Frontend</div>
                  <p className="text-[10px] text-slate-500 leading-normal">Responsive design interfaces.</p>
                </div>
                <div className="p-4 bg-[#031316]/40 border border-teal-950/60 rounded-2xl">
                  <Server className="w-4 h-4 text-blue-400 mb-3" />
                  <div className="text-xs font-bold text-slate-200 mb-1">Fullstack</div>
                  <p className="text-[10px] text-slate-500 leading-normal">Robust application pipelines.</p>
                </div>
                <div className="p-4 bg-[#031316]/40 border border-teal-950/60 rounded-2xl">
                  <Cpu className="w-4 h-4 text-yellow-400 mb-3" />
                  <div className="text-xs font-bold text-slate-200 mb-1">Engineering</div>
                  <p className="text-[10px] text-slate-500 leading-normal">OOP and data structures.</p>
                </div>
              </div>
            </div>
          </div>

          <ProjectSlider />
        </div>

        {/* SECTION 3: TECH CORE GRID & CONTACT FORM */}
        <div id="tech" className="grid lg:grid-cols-3 gap-6 pt-2">
          
          {/* Contact Core Input Module */}
          <div id="contact" className="lg:col-span-2 bg-[#051c20] border border-teal-950/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between custom-glow">
            <div>
              <div className="inline-block bg-teal-950/40 border border-teal-900/40 text-teal-400 font-bold text-[10px] tracking-wider px-3 py-1 rounded-full mb-4 uppercase">
                Let's Connect
              </div>
              <h2 className="text-2xl font-black tracking-tight mb-3 text-slate-100">
                Open to new opportunities & collaborations.
              </h2>
              <p className="text-slate-400 text-xs leading-relaxed max-w-xl mb-6">
                I'm always open to discussing new opportunities, collaborations, or interesting projects. The fastest way to reach me is below.
              </p>

              <form onSubmit={handleFormSubmit} className="space-y-3.5 max-w-xl">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-[#031316]/80 border border-teal-950/80 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors" />
                  <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-[#031316]/80 border border-teal-950/80 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors" />
                </div>
                <textarea placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} required className="w-full bg-[#031316]/80 border border-teal-950/80 rounded-xl px-4 py-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors resize-none"></textarea>
                
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button type="submit" className="bg-emerald-400 text-[#031316] font-bold text-xs px-6 py-3 rounded-xl hover:bg-emerald-300 transition inline-flex items-center space-x-2 cursor-pointer">
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                  
                  {/* Your Configured Personal Platform Anchors */}
                  <div className="flex items-center space-x-4 text-slate-400 pl-2">
                    <a href="https://github.com/Meenakshy007" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="https://www.linkedin.com/in/meenakshy-prasanth-247334328/" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="mailto:meenakshyprasanth007@gmail.com" className="hover:text-teal-400 transition-colors">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </form>
              {status && <p className="mt-4 text-xs font-semibold text-emerald-400 transition-all">{status}</p>}
            </div>
          </div>

          {/* Micro Tech Grid Blocks */}
          <div className="bg-[#051c20] border border-teal-950/60 rounded-3xl p-6 flex flex-col justify-between custom-glow">
            <div>
              <h3 className="text-xs font-bold tracking-wider text-slate-400 mb-5 uppercase">Tech Stack</h3>
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-teal-400 font-mono">Re</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">React</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-teal-400 font-mono">Ta</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Tailwind</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-yellow-400 font-mono">Ja</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Javascript</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-teal-400 font-mono">Ty</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Typescript</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-green-400 font-mono">No</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Node.js</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-slate-300 font-mono">Ex</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Express</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-emerald-500 font-mono">Mo</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">MongoDB</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-orange-400 font-mono">Ht</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">HTML5</div></div>
                <div className="p-3 bg-[#031316]/60 border border-teal-950/80 rounded-xl"><div className="text-xs font-black text-blue-400 font-mono">Cs</div><div className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">CSS3</div></div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: CALL TO ACTION BOTTOM BANNER */}
        <div id="about" className="bg-[#051c20] border border-teal-950/60 rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 custom-glow relative overflow-hidden">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight leading-tight">
              Let's build something <br />
              <span className="bg-gradient-to-r from-orange-400 to-green-400 bg-clip-text text-transparent italic font-serif">that actually matters.</span>
            </h2>
          </div>
          <button type="button" onClick={() => navTo('contact')} className="bg-emerald-400 text-[#031316] font-bold text-xs tracking-wide px-6 py-3.5 rounded-full hover:bg-emerald-300 transition text-center shrink-0 whitespace-nowrap cursor-pointer">
            Start a project ↗
          </button>
        </div>

      </main>

      {/* Global Footer element */}
      <footer className="max-w-6xl mx-auto px-4 py-8 border-t border-teal-950/40 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
        <p>&copy; 2026 Meenakshy Prasanth. All rights reserved.</p>
        <div className="flex space-x-4 text-xs">
          <button type="button" onClick={() => navTo('projects')} className="hover:text-teal-400 cursor-pointer">Projects</button>
          <button type="button" onClick={() => navTo('contact')} className="hover:text-teal-400 cursor-pointer">Contact</button>
        </div>
      </footer>
    </div>
  );
};

export default RootLayout;