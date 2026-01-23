import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram } from 'lucide-react';
import { clsx } from 'clsx';
import WhatsAppButton from './WhatsAppButton';

const WildsLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Memberships', path: '/memberships' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-jungle-black text-bone-white font-sans flex flex-col">
      {/* Navbar */}
      <nav className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-jungle-black/95 backdrop-blur-md border-moss-shadow py-4" : "bg-transparent py-6"
      )}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-bone-white hover:text-wild-green transition-colors uppercase">
            Wilds<span className="text-wild-green">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={clsx(
                  "text-sm font-medium uppercase tracking-widest hover:text-wild-green transition-colors",
                  location.pathname === link.path ? "text-wild-green" : "text-mud-gray"
                )}
              >
                {link.name}
              </Link>
            ))}
            <WhatsAppButton variant="minimal" text="Join" className="!px-4 !py-1" />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-bone-white hover:text-wild-green transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={clsx(
        "fixed inset-0 bg-jungle-black/98 z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 md:hidden",
        isMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="text-2xl font-display font-bold uppercase tracking-widest text-bone-white hover:text-wild-green"
          >
            {link.name}
          </Link>
        ))}
        <WhatsAppButton variant="primary" text="Enter the Wild" />
      </div>

      {/* Main Content */}
      <main className="flex-1 pt-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-moss-shadow border-t border-dark-canopy py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-bone-white">Wilds Gym</h3>
            <p className="text-mud-gray text-sm leading-relaxed">
              Not a business. Not a brand. A place.<br />
              A habitat for strength.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-wild-green uppercase tracking-widest text-sm">Location</h4>
            <p className="text-bone-white">Paris Street, Sweifieh<br/>Amman, Jordan</p>
            <p className="text-bone-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-wild-green inline-block animate-pulse"></span>
              06:00 – 23:00
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-wild-green uppercase tracking-widest text-sm">Contact</h4>
            <p className="text-2xl font-display font-bold text-bone-white">079 888 5011</p>
            <div className="flex gap-4">
              <WhatsAppButton variant="icon" />
              <a href="#" className="p-3 bg-moss-shadow border border-dark-canopy rounded-full text-mud-gray hover:text-wild-green hover:border-wild-green transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-dark-canopy/50 text-center text-xs text-mud-gray">
          &copy; {new Date().getFullYear()} Wilds Gym. All rights reserved.
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/90 to-transparent md:hidden z-30 pointer-events-none">
        <div className="pointer-events-auto">
          <WhatsAppButton
            variant="primary"
            text="Enter the Wild"
            className="w-full shadow-lg shadow-wild-green/20"
          />
        </div>
      </div>
    </div>
  );
};

export default WildsLayout;
