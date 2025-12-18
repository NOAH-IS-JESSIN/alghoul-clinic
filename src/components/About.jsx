import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], [0, 1, 1, 0]);

  return (
    // ID="ABOUT" IS CRITICAL FOR THE NAVBAR LINK
    <section ref={sectionRef} id="about" className="py-32 bg-paper relative border-t border-walnut/5 overflow-hidden">
      
      <div className="absolute top-20 left-10 opacity-[0.03] pointer-events-none">
         <h1 className="text-[200px] font-serif text-walnut leading-none">THE<br/>ARTIST</h1>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left: Text - SIGNATURE REMOVED */}
        <motion.div style={{ opacity }} className="lg:col-span-5 space-y-10">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold block">
            The Surgeon
          </span>
          <h2 className="text-5xl md:text-6xl font-serif text-walnut leading-none">
            A Surgeon’s Hand. <br /> 
            <span className="italic text-leather font-light">An Artist’s Eye.</span>
          </h2>
          <div className="h-[1px] w-24 bg-walnut/20"></div>
          <p className="text-walnut/80 text-lg font-sans font-light leading-relaxed">
            Dr. Alghoul does not just operate; he curates. With a background as a professor at <span className="font-bold">Northwestern</span> and a fellow at the <span className="font-bold">Cleveland Clinic</span>, he brings an academic rigor to the art of facial rejuvenation.
          </p>
        </motion.div>

        {/* Right: Portrait (Unchanged) */}
        <div className="lg:col-span-7 relative flex justify-end">
          <div className="relative w-full md:w-[80%] aspect-[3/4]">
            <div className="absolute top-4 -left-4 w-full h-full border-[1px] border-walnut/30 z-0"></div>
            <div className="relative z-10 bg-walnut p-2 shadow-2xl h-full overflow-hidden">
               <motion.div style={{ y }} className="relative w-full h-[120%] -top-[10%]">
                  <img 
                    src="/dr-alghoul-portrait.jpg" 
                    className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                    alt="Dr. Alghoul" 
                  />
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')] opacity-30 mix-blend-multiply pointer-events-none"></div>
               </motion.div>

               <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-walnut/95 via-walnut/60 to-transparent p-8 pt-24">
                  <h3 className="text-paper font-serif text-2xl">Dr. M. Alghoul</h3>
                  <p className="text-gold text-[9px] uppercase tracking-widest font-bold mt-1">
                    Board Certified Plastic Surgeon
                  </p>
               </div>
            </div>
            
            {/* The Rotating Seal */}
            <div className="absolute -bottom-10 -right-10 z-20 hidden md:block">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="relative w-32 h-32 bg-paper rounded-full border border-gold/30 flex items-center justify-center shadow-xl"
               >
                  <svg viewBox="0 0 100 100" className="w-full h-full absolute inset-0 animate-spin-slow">
                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                    <text className="text-[10px] uppercase font-bold tracking-[0.2em] fill-walnut">
                      <textPath href="#circlePath" startOffset="0%">
                        • Fellowship Trained • Cleveland Clinic •
                      </textPath>
                    </text>
                  </svg>
                  <span className="text-gold font-serif text-xl italic font-bold">A.</span>
               </motion.div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;