import React from 'react';
import Section from '../components/Section';
import WhatsAppButton from '../components/WhatsAppButton';
import { MoveRight, Dumbbell, Users, Flame, MapPin, Clock } from 'lucide-react';
import { clsx } from 'clsx';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop"
            alt="Dark Gym"
            className="w-full h-full object-cover opacity-40 filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-jungle-black via-jungle-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-fog-overlay mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="font-display text-5xl md:text-8xl font-bold tracking-tighter text-bone-white mb-6 uppercase drop-shadow-2xl">
            Wilds Gym
          </h1>
          <p className="text-xl md:text-2xl text-mud-gray font-light mb-8 max-w-2xl mx-auto tracking-wide">
            Train Where the Wild Lives
          </p>
          <div className="flex flex-col items-center gap-2 mb-12">
             <div className="h-px w-24 bg-wild-green mb-4"></div>
             <p className="text-sm uppercase tracking-[0.2em] text-wild-green font-bold">
               Strength • Discipline • Community
             </p>
             <p className="text-bone-white/80">Paris Street — Sweifieh</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <WhatsAppButton text="Enter the Wild" className="min-w-[200px]" />
          </div>
        </div>

        {/* Trust Strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm border-t border-white/10 py-4 z-20 hidden md:block">
          <div className="max-w-7xl mx-auto px-6 flex justify-between text-xs md:text-sm text-mud-gray font-mono uppercase tracking-widest">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-wild-green" /> Paris Street</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-wild-green" /> 06:00 – 23:00</span>
            <span className="flex items-center gap-2 text-wild-green">079 888 5011</span>
          </div>
        </div>
      </section>

      {/* Identity Section */}
      <Section variant="black" className="text-center">
        <h2 className="font-display text-4xl md:text-6xl font-bold text-bone-white mb-8 uppercase leading-none">
          This Is Not a Gym.<br/>
          <span className="text-wild-green">This Is Territory.</span>
        </h2>
        <div className="max-w-3xl mx-auto space-y-6 text-lg text-mud-gray font-light leading-relaxed">
          <p>
            Wilds was built for those who don’t train for likes.
            For those who want to feel dangerous in their own body.
          </p>
          <p>
            Here, progress is earned. Sweat is normal. <strong className="text-bone-white">Discipline is culture.</strong>
          </p>
          <p className="text-xl text-bone-white italic">
            You don’t come here to “work out.” You come here to evolve.
          </p>
        </div>
      </Section>

      {/* The Jungle Advantage */}
      <Section variant="moss">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Dumbbell,
              title: "Serious Training Ground",
              desc: "Free weights. Real space. No distractions. The tools you need to build raw power."
            },
            {
              icon: Users,
              title: "Coaching & Community",
              desc: "You are seen. You are guided. You are pushed. A tribe that demands your best."
            },
            {
              icon: Flame,
              title: "Recovery & Power",
              desc: "Sauna. Jacuzzi. Nutritionist. Build. Recover. Grow. Complete athletic care."
            }
          ].map((item, i) => (
            <div key={i} className="bg-jungle-black border border-dark-canopy p-8 hover:border-wild-green transition-colors group relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <item.icon size={100} className="text-wild-green" />
               </div>
               <item.icon className="w-12 h-12 text-wild-green mb-6" />
               <h3 className="font-display text-2xl font-bold text-bone-white mb-4 uppercase">{item.title}</h3>
               <p className="text-mud-gray leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Facilities Strip */}
      <section className="grid grid-cols-2 md:grid-cols-4 min-h-[300px]">
        {[
          "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2940&auto=format&fit=crop", // Gym floor
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2940&auto=format&fit=crop", // Action
          "https://images.unsplash.com/photo-1544367563-12123d8965cd?q=80&w=2940&auto=format&fit=crop", // Sauna/Spa vibe
          "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=2940&auto=format&fit=crop"  // Weights
        ].map((src, i) => (
          <div key={i} className="relative group h-64 md:h-80 overflow-hidden bg-black">
            <img src={src} alt="Facility" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 filter grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-wild-green font-display uppercase tracking-widest text-sm">Explore</span>
            </div>
          </div>
        ))}
      </section>
      <div className="bg-wild-green text-jungle-black text-center py-2 font-display font-bold uppercase tracking-widest text-sm">
        Strength • Recovery • Evolution
      </div>

      {/* Services Snapshot */}
      <Section variant="black">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="font-display text-4xl font-bold text-bone-white mb-2 uppercase">Training & Services</h2>
            <div className="h-1 w-20 bg-wild-green"></div>
          </div>
          <a href="/services" className="hidden md:flex items-center gap-2 text-wild-green hover:text-white transition-colors uppercase tracking-widest text-sm font-bold mt-4 md:mt-0">
            View All Services <MoveRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {['Open Training', 'Group Classes', 'Personal Coaching', 'Recovery & Nutrition'].map((service, i) => (
            <div key={i} className="border-l-2 border-dark-canopy pl-6 py-2 hover:border-wild-green transition-colors cursor-default">
              <h3 className="font-display text-xl text-bone-white uppercase">{service}</h3>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <WhatsAppButton text="Train With Us" />
        </div>
      </Section>

      {/* Location */}
      <Section variant="moss" id="location">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-bone-white mb-6 uppercase">Find the Wild</h2>
            <div className="space-y-6 text-mud-gray">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-wild-green shrink-0 mt-1" />
                <div>
                  <p className="text-white font-bold uppercase tracking-widest mb-1">Address</p>
                  <p>Paris Street, Sweifieh</p>
                  <p className="font-arabic text-sm mt-1 opacity-80">شارع باريس، الصويفية، عمان</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-wild-green shrink-0 mt-1" />
                <div>
                  <p className="text-white font-bold uppercase tracking-widest mb-1">Hours</p>
                  <p>Daily: 06:00 – 23:00</p>
                </div>
              </div>

              <div className="mt-8">
                 <WhatsAppButton variant="minimal" text="Get Directions (WhatsApp)" />
              </div>
            </div>
          </div>
          <div className="h-[400px] bg-dark-canopy/20 border border-dark-canopy rounded-sm overflow-hidden relative">
            {/* Google Map Embed Placeholder */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3384.974955747683!2d35.8545!3d31.9635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca11e4d356897%3A0x7000000000000000!2sSweifieh%2C%20Amman!5e0!3m2!1sen!2sjo!4v1645000000000!5m2!1sen!2sjo"
              width="100%"
              height="100%"
              style={{border:0, filter: 'grayscale(100%) invert(90%)'}}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border border-wild-green/20 mix-blend-overlay"></div>
          </div>
        </div>
      </Section>

      {/* Final Call */}
      <section className="py-24 md:py-32 bg-jungle-black text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-dark-canopy/20 to-transparent opacity-50"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="font-display text-4xl md:text-7xl font-bold text-bone-white mb-8 uppercase leading-tight">
            You Either Stay the Same — <br/>
            <span className="text-wild-green">Or Enter the Wild.</span>
          </h2>
          <WhatsAppButton text="Message Wilds" className="text-lg px-8 py-4" />
        </div>
      </section>
    </div>
  );
};

export default Home;
