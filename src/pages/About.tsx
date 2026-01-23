import React from 'react';
import Section from '../components/Section';
import WhatsAppButton from '../components/WhatsAppButton';
import { Target, Shield, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col w-full pt-20 md:pt-24">
      {/* Hero */}
      <section className="relative py-20 px-6 bg-jungle-black border-b border-dark-canopy overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-10 grayscale"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
           <h1 className="font-display text-5xl md:text-7xl font-bold text-bone-white uppercase mb-6">
             More Than a Gym.<br/><span className="text-wild-green">A Training Culture.</span>
           </h1>
           <p className="text-xl text-mud-gray max-w-2xl mx-auto leading-relaxed">
             We stripped away the mirrors, the egos, and the distractions. What’s left is pure potential.
           </p>
        </div>
      </section>

      {/* Why Wilds Exists */}
      <Section variant="black">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-bone-white mb-6 uppercase">Why Wilds Exists</h2>
          <p className="text-mud-gray text-lg leading-relaxed mb-8">
            Wilds was built against empty gyms and fake motivation. We saw a world obsessed with appearances, not capability.
            We built Wilds for those who want to reconnect with their primal strength.
            This isn't a showroom. It's a workshop for the human body.
          </p>
        </div>
      </Section>

      {/* Our Law */}
      <Section variant="moss">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-bone-white mb-12 uppercase text-center">Our Law</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-jungle-black p-8 border border-dark-canopy text-center">
              <Target className="w-12 h-12 text-wild-green mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-bone-white mb-2 uppercase">Discipline &gt; Motivation</h3>
              <p className="text-mud-gray text-sm">Motivation is a feeling. Discipline is a practice. We rely on the latter.</p>
            </div>
            <div className="bg-jungle-black p-8 border border-dark-canopy text-center">
              <Shield className="w-12 h-12 text-wild-green mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-bone-white mb-2 uppercase">Guidance &gt; Guessing</h3>
              <p className="text-mud-gray text-sm">Don't guess your way to strength. Follow a path proven by experience.</p>
            </div>
            <div className="bg-jungle-black p-8 border border-dark-canopy text-center">
              <Users className="w-12 h-12 text-wild-green mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold text-bone-white mb-2 uppercase">Tribe &gt; Isolation</h3>
              <p className="text-mud-gray text-sm">Strength is individual, but growth happens in a pack. Here, you belong.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* The Space */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="h-[400px] md:h-[600px] bg-cover bg-center grayscale contrast-125" style={{backgroundImage: "url('https://images.unsplash.com/photo-1590487988256-9ed24133863e?q=80&w=2828&auto=format&fit=crop')"}}></div>
        <div className="bg-jungle-black p-12 md:p-24 flex flex-col justify-center">
          <h2 className="font-display text-4xl font-bold text-bone-white mb-6 uppercase">The Space</h2>
          <p className="text-mud-gray text-lg leading-relaxed mb-6">
            A training jungle. Not a showroom.
            Raw concrete, living greenery, and heavy iron.
            Designed to focus your mind and challenge your body.
          </p>
          <ul className="space-y-3 text-bone-white font-medium">
             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-wild-green"></div> Top-tier Free Weights</li>
             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-wild-green"></div> Functional Training Rig</li>
             <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-wild-green"></div> Recovery Zone (Sauna & Jacuzzi)</li>
          </ul>
        </div>
      </section>

      {/* The People */}
      <Section variant="black" className="text-center">
        <h2 className="font-display text-3xl font-bold text-bone-white mb-6 uppercase">The People</h2>
        <p className="text-mud-gray max-w-2xl mx-auto mb-12">
          Coaches, fighters, everyday beasts.
          Our community is our strongest asset. No judgment, just respect for the grind.
        </p>
        <WhatsAppButton text="Enter the Wild" />
      </Section>
    </div>
  );
};

export default About;
