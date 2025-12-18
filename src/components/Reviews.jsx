import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';

const Reviews = () => {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef });

  const reviews = [
    {
      id: 1,
      name: "Sarah M.",
      procedure: "Rhinoplasty",
      text: "Dr. Alghoul is not just a surgeon, he is an artist. He listened to exactly what I wanted and the results exceeded my expectations. Natural, refined, and perfect.",
      rating: 5,
    },
    {
      id: 2,
      name: "James K.",
      procedure: "Deep Plane Facelift",
      text: "The level of care and professionalism is unmatched. I felt safe and understood throughout the entire process. I look 15 years younger but still like myself.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily R.",
      procedure: "Breast Augmentation",
      text: "From the consultation to the post-op care, everything was top-notch. Dr. Alghoul's attention to detail is incredible. I couldn't be happier.",
      rating: 5,
    },
    {
      id: 4,
      name: "Michael T.",
      procedure: "Blepharoplasty",
      text: "My eyes look refreshed and alert. The recovery was faster than expected. Highly recommend Dr. Alghoul for anyone considering facial surgery.",
      rating: 5,
    },
     {
      id: 5,
      name: "Linda G.",
      procedure: "Neck Lift",
      text: "Professional, skilled, and caring. The results are truly life-changing. I have my confidence back.",
      rating: 5,
    },
  ];

  return (
    <section id="results" className="py-24 bg-midnight text-mist overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-4xl font-serif font-bold mb-4">Client Experiences</h2>
        <p className="text-white/60">Real stories from our patients.</p>
      </div>

      {/* Horizontal Scroll Container */}
      <div 
        ref={containerRef}
        className="flex overflow-x-scroll pb-10 px-6 gap-6 hide-scrollbar snap-x snap-mandatory"
        style={{ scrollBehavior: 'smooth' }}
      >
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="min-w-[350px] md:min-w-[450px] bg-charcoal border border-white/5 p-8 flex flex-col justify-between snap-center hover:border-gold/30 transition-colors duration-300"
          >
            <div>
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-lg text-white/90 italic font-light leading-relaxed mb-8">"{review.text}"</p>
            </div>
            
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
               <div>
                  <p className="font-serif font-bold text-white">{review.name}</p>
                  <p className="text-xs text-gold uppercase tracking-wider">{review.procedure}</p>
               </div>
               <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-serif">
                  {review.name.charAt(0)}
               </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Scroll Indicator */}
      <div className="max-w-7xl mx-auto px-6 mt-4 flex justify-end">
          <p className="text-xs text-white/30 uppercase tracking-widest">Scroll for more</p>
      </div>
      
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Reviews;
