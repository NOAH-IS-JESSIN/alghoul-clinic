import React, { useState } from 'react';
import Section from '../components/Section';
import WhatsAppButton from '../components/WhatsAppButton';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <div className="flex flex-col w-full pt-20 min-h-screen">
      <Section variant="black" className="flex-1 flex flex-col justify-center">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 w-full">

          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-bone-white uppercase mb-6">
                Contact<br/><span className="text-wild-green">The Wild</span>
              </h1>
              <p className="text-mud-gray text-lg max-w-md">
                We don't have a receptionist. We have coaches.
                If you want answers, come to the floor or message us directly.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-moss-shadow border border-dark-canopy rounded-sm group-hover:border-wild-green transition-colors">
                  <MapPin className="w-6 h-6 text-wild-green" />
                </div>
                <div>
                  <h3 className="text-bone-white font-display font-bold uppercase text-lg mb-1">Location</h3>
                  <p className="text-mud-gray">Paris Street, Sweifieh<br/>Amman, Jordan</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-moss-shadow border border-dark-canopy rounded-sm group-hover:border-wild-green transition-colors">
                  <Clock className="w-6 h-6 text-wild-green" />
                </div>
                <div>
                  <h3 className="text-bone-white font-display font-bold uppercase text-lg mb-1">Hours</h3>
                  <p className="text-mud-gray">Daily: 06:00 – 23:00</p>
                  <p className="text-mud-gray text-sm mt-1">Friday: 08:00 – 20:00</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="p-4 bg-moss-shadow border border-dark-canopy rounded-sm group-hover:border-wild-green transition-colors">
                  <Phone className="w-6 h-6 text-wild-green" />
                </div>
                <div>
                  <h3 className="text-bone-white font-display font-bold uppercase text-lg mb-1">Direct Line</h3>
                  <p className="text-mud-gray text-xl">079 888 5011</p>
                  <WhatsAppButton variant="minimal" text="Chat Now" className="mt-2 !px-0 !py-0 !border-0 !text-wild-green hover:!bg-transparent hover:!text-toxic-leaf" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Side */}
          <div className="bg-moss-shadow border border-dark-canopy p-8 md:p-12 flex flex-col justify-center items-center text-center space-y-8">
            <h2 className="font-display text-3xl font-bold text-bone-white uppercase">
              Ready to Enter?
            </h2>
            <p className="text-mud-gray">
              We answer every message personally. No bots.
            </p>

            <WhatsAppButton text="Message Wilds" className="w-full py-6 text-lg" />

            <div className="w-full pt-8 border-t border-white/5">
              <p className="text-sm text-mud-gray mb-4 uppercase tracking-widest">Or Visit Us</p>
              <div className="w-full h-48 bg-black/50 grayscale opacity-60">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3384.974955747683!2d35.8545!3d31.9635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151ca11e4d356897%3A0x7000000000000000!2sSweifieh%2C%20Amman!5e0!3m2!1sen!2sjo!4v1645000000000!5m2!1sen!2sjo"
                  width="100%"
                  height="100%"
                  style={{border:0}}
                  allowFullScreen={true}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
};

export default Contact;
