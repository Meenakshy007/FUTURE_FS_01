import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

export const ProjectSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  const projects = [
    { title: "E-Commerce Website", desc: "A responsive full-stack platform with role-based auth, shopping cart, and payment options.", bullets: ["Role-based Access", "Secure Authentication", "Real-time Updates"], tags: ["MERN", "LIVE", "MONGODB"] },
    { title: "CineCrave Movie Engine", desc: "A movie ticket reservation runtime system built entirely via backend core Java parameters.", bullets: ["Dynamic Seats Mapping", "OOP Design Principles", "Invariants Auditing"], tags: ["JAVA", "CORE", "OOP LOGIC"] },
    { title: "Solar Feasibility Analysis", desc: "An architectural engineering report evaluating energy production viability configurations across campus grids.", bullets: ["Cost-Benefit Analysis", "Sustainability Audits", "Capacity Projections"], tags: ["RESEARCH", "ANALYSIS", "CSE SYSTEM"] }
  ];

  return (
    <div className="lg:col-span-2 bg-[#051c20] border border-teal-950/60 rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative custom-glow">
      <div className="flex items-center justify-between mb-6">
        <div className="inline-block bg-teal-950/40 border border-teal-900/40 text-teal-400 font-bold text-[10px] tracking-wider px-3 py-1 rounded-full">FEATURED PROJECT</div>
        <div className="flex items-center space-x-2">
          <button type="button" onClick={() => setIndex(index === 0 ? 2 : index - 1)} className="w-8 h-8 rounded-full border border-teal-950 bg-[#031316] text-slate-400 hover:text-teal-400 flex items-center justify-center text-xs transition cursor-pointer"><ChevronLeft className="w-3 h-3" /></button>
          <button type="button" onClick={() => setIndex(index === 2 ? 0 : index + 1)} className="w-8 h-8 rounded-full border border-teal-950 bg-[#031316] text-slate-400 hover:text-teal-400 flex items-center justify-center text-xs transition cursor-pointer"><ChevronRight className="w-3 h-3" /></button>
          <span className="text-xs font-mono text-slate-500 ml-2">0{index + 1}/03</span>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h3 className="text-2xl font-black text-slate-100">{projects[index].title}</h3>
          <p className="text-xs text-slate-400 leading-relaxed">{projects[index].desc}</p>
          <div className="space-y-2 pt-2">
            {projects[index].bullets.map((b, i) => (
              <div key={i} className="flex items-center space-x-2 text-xs text-slate-300">
                <CheckCircle className="text-teal-400 w-3 h-3" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-[#031316]/80 border border-teal-950 rounded-2xl p-6 aspect-video flex flex-col justify-between">
          <div className="text-2xl font-black text-teal-500/10 font-mono">WORKSPACE_ENV</div>
          <div className="flex flex-wrap gap-3">
            {projects[index].tags.map((t, i) => <span key={i} className="text-[9px] text-slate-500 font-mono tracking-wider">{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
};