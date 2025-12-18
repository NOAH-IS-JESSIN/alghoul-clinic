import { motion } from 'framer-motion';

const Signature = () => {
  return (
    <section id="signature" className="py-32 bg-walnut relative overflow-hidden text-paper">
      
      {/* Background Texture (Subtle Grain) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: The Technical Narrative */}
          <div className="order-2 lg:order-1 space-y-12">
            <div>
               <span className="text-gold tracking-[0.4em] text-[10px] uppercase font-bold mb-4 block">
                 Signature Procedure
               </span>
               <h2 className="text-5xl md:text-7xl font-serif leading-none mb-8">
                 The Endoscopic <br />
                 <span className="italic font-light text-gold">Brow Lift.</span>
               </h2>
               <div className="w-24 h-[1px] bg-gold/30"></div>
            </div>

            <div className="space-y-8 text-paper/80 font-sans font-light leading-relaxed">
               <p>
                 This is not a "pull." It is a restoration of the upper face's architectural integrity. 
                 By releasing the ligaments endoscopically, Dr. Alghoul restores the brow to its 
                 natural, youthful position without the "startled" look of traditional surgery.
               </p>
               
               <ul className="space-y-4 pt-4 border-t border-gold/10">
                 <li className="flex items-center gap-4">
                   <div className="w-2 h-2 rounded-full bg-gold"></div>
                   <span className="uppercase tracking-widest text-xs">No Visible Scars</span>
                 </li>
                 <li className="flex items-center gap-4">
                   <div className="w-2 h-2 rounded-full bg-gold"></div>
                   <span className="uppercase tracking-widest text-xs">Vertical Restoration</span>
                 </li>
                 <li className="flex items-center gap-4">
                   <div className="w-2 h-2 rounded-full bg-gold"></div>
                   <span className="uppercase tracking-widest text-xs">Triple Arc Volume</span>
                 </li>
               </ul>
            </div>
          </div>

          {/* Right: The "Stacked" Masterpiece Frame */}
          <div className="order-1 lg:order-2 relative flex justify-center lg:justify-end">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="relative p-8 md:p-12 bg-[#241D18] shadow-2xl border border-gold/10"
            >
               {/* The "Matte" Frame */}
               <div className="absolute inset-4 border-[1px] border-gold/30 opacity-50 z-10"></div>
               
               {/* The Image Container */}
               <div className="relative z-0 bg-black aspect-[3/5] w-[300px] md:w-[400px] overflow-hidden">
                  {/* IMPORTANT:
                     1. Move your 'signature-surgery.jpg' to the PUBLIC folder (just like the portrait).
                     2. Use object-contain so the 'Before' (top) and 'After' (bottom) are not cut off.
                  */}
                  <img 
                    src="/signature-surgery.jpg" 
                    alt="Endoscopic Brow Lift Result" 
                    className="w-full h-full object-contain opacity-90 hover:opacity-100 transition-opacity duration-700"
                  />
                  
                  {/* "Clinical Evidence" Stamp */}
                  <div className="absolute bottom-4 right-4 bg-gold/90 text-walnut px-4 py-1 text-[8px] font-bold uppercase tracking-widest">
                    Verified Result
                  </div>
               </div>

               {/* Plaque Label */}
               <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-paper text-walnut px-8 py-3 shadow-xl border border-walnut/10 min-w-[200px] text-center">
                 <span className="block font-serif italic text-lg">Fig 1. The Triple Arc</span>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Signature;