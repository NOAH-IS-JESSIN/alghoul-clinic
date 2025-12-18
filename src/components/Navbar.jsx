import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect scroll to shrink navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: "The Artist", href: "#about" },
    { name: "Signature", href: "#signature" }, // Note: Add id="signature" to Signature.jsx
    { name: "Index", href: "#services" },
    { name: "Results", href: "#results" },
    { name: "Process", href: "#process" }, // Note: Add id="process" to Process.jsx
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-paper/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="z-50 relative group">
            <h1 className="text-2xl font-serif text-walnut tracking-widest">
              ALGHOUL<span className="text-gold">.</span>
            </h1>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-[10px] uppercase tracking-[0.2em] font-bold text-walnut hover:text-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="px-6 py-3 border border-walnut/20 text-[10px] uppercase tracking-[0.2em] font-bold text-walnut hover:bg-walnut hover:text-gold transition-all">
              Consultation
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden z-50">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-walnut p-2">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </nav>

      {/* MOBILE FULLSCREEN MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-walnut z-40 flex flex-col justify-center items-center text-paper"
          >
            <div className="space-y-8 text-center">
              {links.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                >
                  <a 
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-4xl font-serif hover:text-gold transition-colors block"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
              
              <div className="w-12 h-[1px] bg-gold/30 mx-auto my-8"></div>
              
              <button className="text-[10px] uppercase tracking-[0.3em] font-bold border border-gold/30 px-8 py-4 hover:bg-gold hover:text-walnut transition-colors">
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;