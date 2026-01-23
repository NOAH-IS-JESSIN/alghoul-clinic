import React from 'react';
import Section from '../components/Section';
import WhatsAppButton from '../components/WhatsAppButton';
import { Check } from 'lucide-react';

const Memberships = () => {
  const tiers = [
    {
      name: "Base",
      includes: "Open Training",
      features: ["Full Gym Access", "Locker Room Access", "Sauna & Jacuzzi", "Free Wi-Fi"],
      highlight: false
    },
    {
      name: "Core",
      includes: "Training + Classes",
      features: ["Everything in Base", "Unlimited Group Classes", "Priority Support", "Guest Pass (1/month)"],
      highlight: true
    },
    {
      name: "Apex",
      includes: "Training + Classes + Coaching",
      features: ["Everything in Core", "Personal Training Sessions", "Custom Nutrition Plan", "Performance Tracking"],
      highlight: false
    }
  ];

  return (
    <div className="flex flex-col w-full pt-20">
      <section className="bg-jungle-black pt-16 pb-12 px-6 text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-bone-white uppercase mb-4 leading-tight">
            There Is No "Plan."<br/><span className="text-wild-green">There Is Commitment.</span>
          </h1>
          <p className="text-mud-gray max-w-xl mx-auto mt-6">
            Membership means access to the territory.
            The only difference is the level of guidance you demand.
          </p>
       </section>

       <Section variant="black">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
           {tiers.map((tier, i) => (
             <div
                key={i}
                className={`
                  relative p-8 border flex flex-col h-full
                  ${tier.highlight
                    ? 'bg-moss-shadow border-wild-green shadow-[0_0_30px_rgba(0,200,83,0.1)] scale-105 z-10'
                    : 'bg-jungle-black border-dark-canopy opacity-90 hover:opacity-100 hover:border-mud-gray transition-all'}
                `}
             >
               {tier.highlight && (
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-wild-green text-black px-4 py-1 text-xs font-bold uppercase tracking-widest">
                   Most Popular
                 </div>
               )}

               <h3 className="font-display text-3xl font-bold text-bone-white uppercase mb-2">{tier.name}</h3>
               <p className="text-wild-green text-sm font-bold uppercase tracking-wider mb-8 border-b border-white/10 pb-8">
                 {tier.includes}
               </p>

               <ul className="space-y-4 mb-12 flex-1">
                 {tier.features.map((feature, idx) => (
                   <li key={idx} className="flex items-start gap-3 text-mud-gray text-sm">
                     <Check className="w-5 h-5 text-wild-green shrink-0" />
                     {feature}
                   </li>
                 ))}
               </ul>

               <WhatsAppButton
                 variant={tier.highlight ? 'primary' : 'minimal'}
                 text={`Select ${tier.name}`}
                 className="w-full text-center justify-center"
               />
             </div>
           ))}
         </div>

         <div className="mt-16 text-center">
            <p className="text-mud-gray text-sm mb-4">Not sure where to start?</p>
            <WhatsAppButton text="Ask About Membership" variant="minimal" />
         </div>
       </Section>
    </div>
  );
};

export default Memberships;
