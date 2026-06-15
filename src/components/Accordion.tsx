import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const Accordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    { 
      title: "How I Think", 
      description: "Systems first, polish later. I approach problems by understanding the full system before diving into implementation. Architecture, data flow, and scalability come first — then UI polish and micro-interactions." 
    },
    { 
      title: "Beyond Development", 
      description: "Design, writing, learning loops. I bridge the gap between engineering execution and interface ergonomics by analyzing full case models." 
    },
    { 
      title: "Currently Growing", 
      description: "TypeScript, system design, AI. Building advanced API endpoints, data optimization layer mapping, and state architectures." 
    },
    { 
      title: "What's Next", description: "Shipping for real users. Transitioning structural production code engines into scalable live platforms." 
    }
  ];

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div 
            key={idx} 
            className={`transition-all duration-300 bg-[#031316]/40 border rounded-2xl overflow-hidden ${
              isOpen ? 'border-teal-500/50 card-highlight bg-[#031316]/90' : 'border-teal-950/60'
            }`}
          >
            <button 
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full text-left p-4 sm:p-5 flex items-center justify-between focus:outline-none cursor-pointer"
            >
              <span className={`text-xs font-bold tracking-wide transition-colors ${isOpen ? 'text-teal-400' : 'text-slate-200'}`}>
                {item.title}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-teal-400' : ''}`} />
            </button>
            <div 
              className="transition-all duration-300 ease-in-out px-5 overflow-hidden"
              style={{ maxHeight: isOpen ? '140px' : '0px', opacity: isOpen ? 1 : 0 }}
            >
              <p className="text-xs text-slate-400 pb-5 leading-relaxed">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};