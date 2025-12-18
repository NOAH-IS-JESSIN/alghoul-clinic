import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      date: "2025-12-16",
      stars: 5,
      text: "I came to Dr. Mohammad with several concerns related to my eyes... He guided me professionally and honestly toward the right procedures for my case, focusing on natural and balanced results.",
      procedure: "Lower Blepharoplasty & Endoscopic Brow Lift",
      author: "Verified Patient"
    }
  ];

  return (
    <section className="py-24 bg-regal text-alabaster overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">
            Patient Stories
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Exceptional Care, <br />
            <span className="italic font-light text-gold">Natural Results.</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 md:p-12 border border-white/10 relative"
            >
              <Quote className="absolute top-8 right-8 text-gold/20 w-16 h-16" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(rev.stars)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-8 italic">
                "{rev.text}"
              </p>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-8 border-t border-white/10">
                <div>
                  <p className="text-white font-bold tracking-widest text-xs uppercase">{rev.author}</p>
                  <p className="text-gold text-[10px] uppercase tracking-widest mt-1">{rev.procedure}</p>
                </div>
                <div className="text-right">
                  <p className="text-bronze text-[10px] uppercase tracking-widest">{rev.date}</p>
                  <p className="text-sand text-[8px] uppercase tracking-widest mt-1">Google Review</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="text-gold uppercase tracking-[0.2em] text-[10px] font-bold border-b border-gold/30 pb-2 hover:border-gold transition-all">
            Read More Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;