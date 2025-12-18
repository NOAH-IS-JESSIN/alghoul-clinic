import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-paper flex flex-col justify-center px-6">
      
      {/* 1. The "Surgical Beauty" Element */}
      <div className="absolute top-0 right-0 w-full md:w-[55%] h-full z-0 pointer-events-none">
        <div className="relative w-full h-full">
           
           {/* Fade into paper background */}
           <div className="absolute inset-0 bg-gradient-to-l from-paper via-paper/10 to-transparent z-10"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper z-10"></div>
           
           {/* IMAGE: High-End Beauty Portrait (Focus on Contour/Skin) 
               Using a B&W contour shot to match the Walnut theme.
           */}
           <img 
             src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop" 
             className="w-full h-full object-cover object-top mix-blend-multiply opacity-70 grayscale contrast-125"
             alt="Facial Contour Study"
           />

           {/* 2. The "Surgical Grid" (Implies Measurement & Precision) */}
           <div className="absolute inset-0 opacity-20">
              {/* Vertical Axis Line (The Centerline) */}
              <div className="absolute top-0 right-[40%] w-[1px] h-full bg-gold"></div>
              {/* Horizontal Eye-Level Line */}
              <div className="absolute top-[35%] right-0 w-full h-[1px] bg-gold"></div>
              {/* Golden Ratio Box */}
              <div className="absolute top-[35%] right-[20%] w-[20%] h-[30%] border border-gold/50"></div>
              {/* Decorative 'Measurement' Ticks */}
              <div className="absolute top-[38%] right-[39.5%] text-[8px] text-walnut font-bold font-sans">1.618</div>
           </div>
        </div>
      </div>

      {/* Spotlight for Text */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(222,217,209,0.9),transparent_70%)] pointer-events-none z-0"></div>

      {/* 3. The Content */}
      <div className="container mx-auto relative z-20 pt-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-4xl"
        >
          {/* Tagline */}
          <div className="flex items-center gap-4 mb-8">
             <div className="w-12 h-[1px] bg-walnut"></div>
             <span className="text-walnut tracking-[0.4em] text-[10px] uppercase font-bold">
               Facial Architecture
             </span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-serif text-walnut leading-[0.9] mb-10 drop-shadow-xl">
            The Art of <br />
            <span className="italic font-light text-leather">Proportion.</span>
          </h1>

          <p className="max-w-md text-sm md:text-base font-sans font-light text-walnut/80 leading-relaxed mb-10 border-l border-gold/40 pl-6">
            Refining the human form through the precise application of surgical science and aesthetic intuition.
          </p>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative inline-block group cursor-pointer">
              <div className="absolute -inset-2 border border-walnut/10 scale-95 group-hover:scale-100 transition-transform duration-500"></div>
              <a href="#footer" className="relative bg-walnut text-paper font-sans tracking-[0.2em] text-[10px] font-bold uppercase py-4 px-10 block hover:bg-leather transition-colors shadow-lg">
                Book Consultation
              </a>
            </div>
            <a href="#results" className="flex items-center gap-2 px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-bold text-walnut hover:text-leather transition-colors">
               View Gallery <span className="text-gold">→</span>
            </a>
          </div>

        </motion.div>
      </div>

      {/* Bottom Frame Line */}
      <div className="absolute bottom-12 left-0 w-full h-[1px] bg-gold/10"></div>
    </section>
  );
};

export default Hero;