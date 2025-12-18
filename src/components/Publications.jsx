import { motion } from 'framer-motion';

const Publications = () => {
  const logos = [
    { name: "Northwestern University", label: "Former Professor" },
    { name: "Cleveland Clinic", label: "Alumni" },
    { name: "ASPS", label: "Board Member" },
    { name: "Aesthetic Journal", label: "Published Author" },
  ];

  return (
    <section className="py-20 bg-alabaster border-b border-sand/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
            Academic & Media Authority
          </span>
          <h2 className="text-2xl font-serif text-regal italic">
            Global Recognition in Plastic Surgery
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
          {logos.map((logo, index) => (
            <div key={index} className="flex flex-col items-center space-y-2">
              <p className="text-regal font-serif text-lg md:text-xl tracking-tighter uppercase font-bold">
                {logo.name}
              </p>
              <div className="h-[1px] w-8 bg-gold/50"></div>
              <p className="text-[8px] uppercase tracking-widest text-bronze font-bold">
                {logo.label}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-bronze text-sm font-light italic max-w-2xl mx-auto leading-relaxed">
            "Dr. Alghoul is the innovator of the Triple Arc Lift and has published extensively in prestigious 
            medical journals including the ASPS and Northwestern Feinberg School of Medicine journals." 
           
          </p>
        </div>
      </div>
    </section>
  );
};

export default Publications;