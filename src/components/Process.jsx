import { motion } from 'framer-motion';
import { FileText, ScanFace, Sparkles, HeartPulse } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      id: "01",
      title: "The Consultation",
      icon: <FileText className="w-6 h-6" />,
      desc: "An in-depth 60-minute analysis where Dr. Alghoul listens to your goals and evaluates your unique anatomy."
    },
    {
      id: "02",
      title: "The Blueprint",
      icon: <ScanFace className="w-6 h-6" />,
      desc: "A bespoke surgical plan is designed, mapping the exact vectors of lift to ensure natural, long-lasting harmony."
    },
    {
      id: "03",
      title: "The Procedure",
      icon: <Sparkles className="w-6 h-6" />,
      desc: "Performed in a fully accredited surgical facility using advanced twilight sedation for maximum safety and comfort."
    },
    {
      id: "04",
      title: "The Recovery",
      icon: <HeartPulse className="w-6 h-6" />,
      desc: "A monitored healing protocol designed to minimize downtime, with dedicated follow-ups to track your progress."
    }
  ];

  return (
    <section id="process" className="py-24 bg-paper border-t border-walnut/5 relative overflow-hidden">
      
      {/* Background Grid (Blueprint Paper) */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#2D241E 1px, transparent 1px), linear-gradient(90deg, #2D241E 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-gold tracking-[0.4em] text-[10px] uppercase font-bold block mb-4">
            The Methodology
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-walnut">
            Your Journey to <span className="italic text-leather">Restoration.</span>
          </h2>
        </div>

        {/* The Timeline Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Connector Line (Hidden on mobile/last item) */}
              {idx !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-[1px] bg-walnut/10 -z-10"></div>
              )}

              <div className="bg-paper border border-walnut/10 p-8 hover:border-gold/50 transition-colors duration-500 h-full relative">
                 {/* Step Number */}
                 <span className="absolute top-4 right-4 text-[40px] font-serif text-walnut/5 leading-none group-hover:text-gold/10 transition-colors">
                   {step.id}
                 </span>

                 {/* Icon */}
                 <div className="w-16 h-16 bg-walnut text-gold flex items-center justify-center rounded-full mb-8 shadow-xl group-hover:scale-110 transition-transform duration-500">
                   {step.icon}
                 </div>

                 <h3 className="text-xl font-serif text-walnut mb-4">{step.title}</h3>
                 <p className="text-sm font-light text-walnut/70 leading-relaxed">
                   {step.desc}
                 </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
           <button className="bg-walnut text-paper px-10 py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-gold transition-colors shadow-xl">
             Schedule Your Consultation
           </button>
        </div>

      </div>
    </section>
  );
};

export default Process;