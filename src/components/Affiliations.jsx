import { motion } from 'framer-motion';

const Affiliations = () => {
  const credentials = [
    { name: "Northwestern", sub: "School of Medicine" },
    { name: "Cleveland Clinic", sub: "Fellowship Alumni" },
    { name: "ASPS", sub: "Plastic Surgeons Society" },
    { name: "Northwestern", sub: "Memorial Hospital" },
    { name: "The Aesthetic Society", sub: "ASAPS Member" },
    { name: "Am. College", sub: "of Surgeons" }
  ];

  return (
    <section className="py-12 bg-paper border-y border-walnut/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center justify-center opacity-60">
          {credentials.map((cred, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <h4 className="text-walnut font-serif text-base md:text-lg leading-tight mb-1 group-hover:text-leather transition-colors">
                {cred.name}
              </h4>
              <p className="text-[8px] uppercase tracking-[0.2em] text-walnut/60 font-bold">
                {cred.sub}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Affiliations;