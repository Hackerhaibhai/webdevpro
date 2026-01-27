import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../constants';

interface WhatsAppButtonProps {
  text?: string;
  message?: string;
  className?: string;
  variant?: 'primary' | 'outline' | 'sticky' | 'minimal';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  text = "Order on WhatsApp", 
  message = "Hi, I'm interested in starting a website project. Can we discuss?",
  className = "",
  variant = 'primary',
  size = 'md',
  showIcon = true
}) => {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  if (variant === 'sticky') {
    return (
      <button
        onClick={handleClick}
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-brand-500 hover:bg-brand-600 text-white pl-5 pr-6 py-4 rounded-full shadow-[0_4px_20px_rgba(34,197,94,0.4)] transition-all duration-300 transform hover:scale-105 group ${className}`}
        aria-label="Chat on WhatsApp"
      >
        <div className="relative">
           <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-brand-500 z-10"></span>
           <MessageCircle className="w-6 h-6 animate-pulse-slow" />
        </div>
        <div className="flex flex-col items-start">
          <span className="text-xs font-medium text-green-100 uppercase tracking-wider">Online Now</span>
          <span className="font-bold text-base leading-none">Chat with Expert</span>
        </div>
      </button>
    );
  }

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3.5 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const baseStyles = "inline-flex items-center justify-center gap-2 font-bold rounded-lg transition-all duration-200 transform active:scale-95";
  
  const variantStyles = {
    primary: "bg-brand-500 hover:bg-brand-600 text-white shadow-lg hover:shadow-brand-500/30",
    outline: "border-2 border-brand-500 text-brand-600 hover:bg-brand-50 hover:border-brand-600",
    minimal: "text-brand-600 hover:text-brand-700 underline-offset-4 hover:underline p-0"
  };

  return (
    <button
      onClick={handleClick}
      className={`${baseStyles} ${variantStyles[variant]} ${variant !== 'minimal' ? sizeClasses[size] : ''} ${className}`}
    >
      {showIcon && <MessageCircle className={`${size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'}`} />}
      {text}
      {variant === 'primary' && <ArrowRight className="w-4 h-4 ml-1 opacity-80 group-hover:translate-x-1 transition-transform" />}
    </button>
  );
};