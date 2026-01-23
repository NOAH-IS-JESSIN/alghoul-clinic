import React from 'react';
import { clsx } from 'clsx';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: 'black' | 'moss' | 'image';
}

const Section: React.FC<SectionProps> = ({
  children,
  className,
  id,
  variant = 'black'
}) => {
  const variants = {
    black: "bg-jungle-black",
    moss: "bg-moss-shadow border-t border-dark-canopy",
    image: "relative bg-jungle-black bg-opacity-90",
  };

  return (
    <section
      id={id}
      className={clsx(
        "relative w-full py-16 md:py-24 overflow-hidden",
        variants[variant],
        className
      )}
    >
      {/* Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-repeat z-0 mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {children}
      </div>
    </section>
  );
};

export default Section;
