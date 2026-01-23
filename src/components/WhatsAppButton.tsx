import React from 'react';
import { clsx } from 'clsx';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  className?: string;
  text?: string;
  variant?: 'primary' | 'minimal' | 'icon';
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  className,
  text = 'Message Wilds',
  variant = 'primary'
}) => {
  const phoneNumber = '962798885011';
  const message = encodeURIComponent('Hi, I want to train at Wilds Gym.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 font-display uppercase tracking-wider font-bold cursor-pointer";

  const variants = {
    primary: "bg-wild-green text-black hover:bg-toxic-leaf px-6 py-3 clip-path-slant hover:shadow-[0_0_20px_rgba(26,255,100,0.4)]",
    minimal: "text-wild-green border border-wild-green hover:bg-wild-green/10 px-6 py-2",
    icon: "bg-wild-green text-black p-3 rounded-full hover:bg-toxic-leaf hover:shadow-lg hover:scale-110",
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(baseStyles, variants[variant], className)}
    >
      <MessageCircle className={clsx("w-5 h-5", variant !== 'icon' && "mr-2")} />
      {variant !== 'icon' && <span>{text}</span>}
    </a>
  );
};

export default WhatsAppButton;
