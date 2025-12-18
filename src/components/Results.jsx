import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ScanLine } from 'lucide-react';

const Results = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Handle the drag logic
  const handleMove = (event) => {
    if (!containerRef.current) return;
    
    const { left, width } = containerRef.current.getBoundingClientRect();
    // Support both mouse and touch
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    
    let pos = ((clientX - left) / width) * 100;
    // Clamp between 0 and 100
    pos = Math.min(100, Math.max(0, pos));
    
    setSliderPosition(pos);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  return (
    <section id="results" className="py-32 bg-walnut relative overflow-hidden text-paper">
      
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div className="container mx-auto px-6">
        
        {/* Header: The "Case Study" Title */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-gold/20 pb-12">
           <div className="space-y-4">
             <span className="text-gold tracking-[0.4em] text-[10px] uppercase font-bold block">
               Clinical Evidence
             </span>
             <h2 className="text-5xl md:text-7xl font-serif leading-none">
               The <span className="italic font-light text-gold">Reveal.</span>
             </h2>
           </div>
           
           <div className="hidden md:block text-right">
             <p className="text-[10px] uppercase tracking-widest opacity-60 font-bold mb-2">
               Case ID: #AG-2025-EYE
             </p>
             <p className="text-xl font-serif italic">Periorbital Restoration</p>
           </div>
        </div>

        {/* THE INTERACTIVE SLIDER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: The Comparisons Frame */}
          <div className="lg:col-span-8 relative">
             <div 
               ref={containerRef}
               className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden border-[8px] border-[#1a1512] shadow-2xl cursor-ew-resize select-none"
               onMouseMove={handleMove}
               onTouchMove={handleMove}
               onMouseDown={handleMouseDown}
               onMouseUp={handleMouseUp}
               onMouseLeave={handleMouseUp}
             >
                {/* 1. The "AFTER" Image (Background Layer) */}
                <img 
                  src="/results-after.jpg" 
                  className="absolute inset-0 w-full h-full object-cover"
                  alt="After Surgery" 
                />
                 <div className="absolute top-6 right-6 bg-walnut/80 backdrop-blur px-3 py-1 border border-gold/30 z-0">
                    <span className="text-gold text-[9px] font-bold uppercase tracking-widest">After</span>
                 </div>

                {/* 2. The "BEFORE" Image (Foreground Layer - Clipped) */}
                <div 
                  className="absolute inset-0 w-full h-full overflow-hidden border-r border-gold/50"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img 
                    src="/results-before.jpg" 
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    // Important: max-w-none keeps the image strictly aligned with the background
                    style={{ width: containerRef.current ? containerRef.current.clientWidth : '100%' }}
                    alt="Before Surgery" 
                  />
                  {/* Before Label */}
                  <div className="absolute top-6 left-6 bg-paper/90 px-3 py-1 border border-walnut/10">
                    <span className="text-walnut text-[9px] font-bold uppercase tracking-widest">Before</span>
                  </div>
                </div>

                {/* 3. The Slider Handle (The Gold Line) */}
                <div 
                  className="absolute top-0 bottom-0 w-[2px] bg-gold cursor-ew-resize z-20 shadow-[0_0_20px_rgba(156,130,88,0.5)]"
                  style={{ left: `${sliderPosition}%` }}
                >
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-xl border-4 border-walnut">
                      <ScanLine className="text-walnut w-5 h-5" />
                   </div>
                </div>

             </div>
             
             {/* Instruction Text */}
             <div className="mt-6 flex justify-center opacity-40">
                <span className="text-[9px] uppercase tracking-[0.3em] flex items-center gap-4">
                  <ArrowLeft className="w-3 h-3" /> Drag to Compare <ArrowRight className="w-3 h-3" />
                </span>
             </div>
          </div>

          {/* Right: The Case Notes */}
          <div className="lg:col-span-4 space-y-10">
            <div className="bg-[#241D18] p-8 border border-gold/10 relative">
               <div className="absolute -top-3 left-8 bg-gold text-walnut px-3 py-1 text-[8px] font-bold uppercase tracking-widest">
                 Surgeon's Notes
               </div>
               
               <p className="font-serif text-2xl leading-relaxed italic text-paper/90 mb-6">
                 "The goal was not to change the shape of the eye, but to unveil it. By releasing the brow ligaments, we restored the 'alert' look without tension."
               </p>
               
               <ul className="space-y-4 text-xs font-sans tracking-wide text-paper/60">
                 <li className="flex justify-between border-b border-white/5 pb-2">
                   <span>Procedure</span>
                   <span className="text-gold">Endoscopic Brow Lift</span>
                 </li>
                 <li className="flex justify-between border-b border-white/5 pb-2">
                   <span>Recovery</span>
                   <span className="text-gold">10 Days</span>
                 </li>
                 <li className="flex justify-between border-b border-white/5 pb-2">
                   <span>Anesthesia</span>
                   <span className="text-gold">Twilight Sedation</span>
                 </li>
               </ul>
            </div>

            <button className="w-full py-6 border border-gold/30 text-gold uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-gold hover:text-walnut transition-all duration-500">
               View Full Archive
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Results;