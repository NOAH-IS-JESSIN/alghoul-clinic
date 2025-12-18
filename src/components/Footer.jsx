import { Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#1a1512] text-paper/80 pt-32 pb-12 border-t border-gold/10 relative overflow-hidden">
       
       {/* Decorative Giant Letter */}
       <div className="absolute top-0 right-0 text-[300px] font-serif opacity-[0.03] leading-none pointer-events-none select-none text-gold">
         A
       </div>

       <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-16 relative z-10">
         
         <div className="space-y-8">
           <h3 className="text-2xl font-serif text-paper tracking-widest">
             ALGHOUL<span className="text-gold">.</span>
           </h3>
           <p className="text-xs uppercase tracking-widest opacity-50 leading-loose max-w-xs">
             Restoring anatomical balance through the art of preservation and precision.
           </p>
         </div>

         <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-8">Sitemap</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase opacity-60">
               <li className="hover:text-gold hover:opacity-100 cursor-pointer transition-all">The Philosophy</li>
               <li className="hover:text-gold hover:opacity-100 cursor-pointer transition-all">Surgical Index</li>
               <li className="hover:text-gold hover:opacity-100 cursor-pointer transition-all">Gallery Archive</li>
            </ul>
         </div>

         <div>
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-8">Contact</h4>
            <ul className="space-y-4 text-xs tracking-widest uppercase opacity-60">
               <li>Prs. Alia St, Amman</li>
               <li>+962 7 9003 5323</li>
               <li>info@dralghoul.com</li>
            </ul>
         </div>

         <div className="flex flex-col justify-between">
            <h4 className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-8">Connect</h4>
            <div className="flex gap-6 opacity-60">
              <Instagram className="w-5 h-5 hover:text-gold hover:scale-110 transition-all cursor-pointer" />
              <Linkedin className="w-5 h-5 hover:text-gold hover:scale-110 transition-all cursor-pointer" />
              <Mail className="w-5 h-5 hover:text-gold hover:scale-110 transition-all cursor-pointer" />
            </div>
         </div>

       </div>

       <div className="container mx-auto px-6 mt-32 pt-8 border-t border-paper/5 flex flex-col md:flex-row justify-between items-center opacity-30 text-[9px] uppercase tracking-widest">
          <p>© 2025 Dr. Alghoul Clinic.</p>
          <p>Crafted by Mawqeijo.</p>
       </div>
    </footer>
  );
};

export default Footer;