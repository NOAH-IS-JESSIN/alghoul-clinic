import React from 'react';
import Section from '../components/Section';
import WhatsAppButton from '../components/WhatsAppButton';
import { Dumbbell, Users, UserCheck, Apple, Waves } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Open Training",
      subtitle: "For Lone Wolves",
      desc: "Full access to the floor. Your program, your pace. The best equipment in Amman at your disposal.",
      icon: Dumbbell
    },
    {
      title: "Group Training",
      subtitle: "For Pack Energy",
      desc: "High-intensity sessions led by expert coaches. Push your limits with the tribe.",
      icon: Users
    },
    {
      title: "Personal Coaching",
      subtitle: "For Transformation",
      desc: "1-on-1 guidance. Technique correction. Custom programming. The fastest path to results.",
      icon: UserCheck
    },
    {
      title: "Nutritionist",
      subtitle: "Fuel Your Body",
      desc: "You can't out-train a bad diet. Get a meal plan that supports your goals and lifestyle.",
      icon: Apple
    },
    {
      title: "Sauna & Jacuzzi",
      subtitle: "Recover Like an Athlete",
      desc: "Essential for recovery. Reduce soreness, improve circulation, and relax your mind.",
      icon: Waves
    }
  ];

  return (
    <div className="flex flex-col w-full pt-20">
       <section className="bg-jungle-black pt-16 pb-12 px-6 text-center">
          <h1 className="font-display text-5xl md:text-7xl font-bold text-bone-white uppercase mb-4">
            Choose How You <span className="text-wild-green">Hunt</span>
          </h1>
          <p className="text-mud-gray max-w-xl mx-auto">
            From solo sessions to guided transformation, we have the tools.
          </p>
       </section>

       <Section variant="moss">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
           {services.map((service, i) => (
             <div key={i} className="bg-jungle-black p-8 border border-dark-canopy hover:border-wild-green transition-all group hover:-translate-y-2">
               <div className="flex justify-between items-start mb-6">
                 <service.icon className="w-10 h-10 text-wild-green opacity-80 group-hover:opacity-100 transition-opacity" />
                 <span className="text-xs font-mono uppercase text-dark-canopy group-hover:text-toxic-leaf transition-colors">0{i+1}</span>
               </div>
               <h3 className="font-display text-2xl font-bold text-bone-white uppercase mb-1">{service.title}</h3>
               <p className="text-wild-green text-sm font-bold uppercase tracking-wider mb-4">{service.subtitle}</p>
               <p className="text-mud-gray text-sm leading-relaxed">{service.desc}</p>
             </div>
           ))}
         </div>
       </Section>

       <Section variant="black" className="text-center py-24">
         <p className="font-display text-2xl md:text-4xl text-bone-white uppercase mb-8 leading-tight">
           "You don’t choose online.<br/>You choose on the floor."
         </p>
         <WhatsAppButton text="Visit Wilds" />
       </Section>
    </div>
  );
};

export default Services;
