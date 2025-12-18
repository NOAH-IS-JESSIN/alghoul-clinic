import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Services = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 0,
      title: "Oculoplastic",
      subtitle: "The Signature Gaze",
      desc: "Specialized restoration of the eyelids and brow, focusing on the preservation of expression rather than alteration.",
      list: ["Endoscopic Brow Lift", "Upper Blepharoplasty", "Lower Lid Tightening", "Ptosis Correction"],
      img: "/service-eyes.jpg"
    },
    {
      id: 1,
      title: "Facial Architecture",
      subtitle: "Structural Rejuvenation",
      desc: "Comprehensive lifting techniques that address the deep-plane foundation of the face for permanent, natural results.",
      list: ["Deep Plane Facelift", "Neck Lift", "Lip Lift", "Fat Transfer"],
      img: "/service-face.jpg"
    },
    {
      id: 2,
      title: "Body Contouring",
      subtitle: "Sculptural Precision",
      desc: "Refining the silhouette through high-definition lipo-sculpture and post-weight loss restoration.",
      list: ["High-Def Liposuction", "Tummy Tuck", "Arm Lift", "Thigh Lift"],
      img: "/service-body.jpg"
    }
  ];

  return (
    <section id="services" className="py-24 md:py-0 bg-paper relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
          
          {/* LEFT COLUMN: The Menu */}
          <div className="py-12 md:py-32 pr-0 lg:pr-20 flex flex-col justify-center z-20">
            <span className="text-gold tracking-[0.4em] text-[10px] uppercase font-bold mb-12 block">
              Surgical Index
            </span>
            
            <div className="space-y-6">
              {services.map((service, index) => (
                <div 
                  key={service.id}
                  onClick={() => setActiveService(index)} // Tap to activate on mobile
                  onMouseEnter={() => setActiveService(index)} // Hover on desktop
                  className={`group cursor-pointer transition-all duration-500 border-l-2 pl-6 md:pl-8 ${
                    activeService === index 
                      ? 'border-walnut opacity-100' 
                      : 'border-walnut/10 opacity-40 hover:opacity-70'
                  }`}
                >
                  <span className="text-[10px] font-bold tracking-widest block mb-2 font-sans">
                    0{index + 1}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-serif text-walnut mb-4 group-hover:italic transition-all">
                    {service.title}
                  </h3>
                  
                  {/* Expandable Details */}
                  <div className={`overflow-hidden transition-all duration-500 ${
                    activeService === index ? 'max-h-[500px] opacity-100 mt-6' : 'max-h-0 opacity-0'
                  }`}>
                    
                    {/* MOBILE ONLY: The Inline Image */}
                    <div className="lg:hidden w-full h-48 mb-6 overflow-hidden rounded-sm relative">
                       <img 
                         src={service.img} 
                         className="w-full h-full object-cover grayscale contrast-125 sepia-[0.2]"
                         alt={service.title} 
                       />
                       <div className="absolute inset-0 bg-walnut/10 mix-blend-multiply"></div>
                    </div>

                    <p className="text-sm font-light text-walnut/80 mb-6 leading-relaxed max-w-md">
                      {service.desc}
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] uppercase tracking-wider font-bold text-leather">
                      {service.list.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-gold rounded-full"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-walnut">
                      View Cases <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Desktop Sticky Viewfinder (Unchanged) */}
          <div className="hidden lg:block relative h-screen sticky top-0 border-l border-walnut/10">
            <div className="absolute inset-0 bg-[#E5E1D9]">
              <AnimatePresence mode='wait'>
                <motion.div
                  key={activeService}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="w-full h-full"
                >
                   <img 
                     src={services[activeService]?.img} 
                     alt={services[activeService]?.title}
                     onError={(e) => {e.target.style.display='none'}}
                     className="w-full h-full object-cover grayscale contrast-125 sepia-[0.2]"
                   />
                   <div className="absolute inset-0 opacity-20 pointer-events-none">
                      <div className="w-full h-full border-[20px] border-paper/50"></div>
                   </div>
                   <div className="absolute inset-0 bg-walnut/10 mix-blend-multiply"></div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;