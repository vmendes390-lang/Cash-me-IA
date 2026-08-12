import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SalesConfig } from '../types';

interface FloatingMobileBarProps {
  config: SalesConfig;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ config }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show bar after scrolling down 350px
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-50 animate-fade-in transition-all">
      <div className="bg-[#090817]/95 backdrop-blur-md p-3 rounded-2xl border border-[#A742FF]/60 shadow-2xl glow-purple flex items-center justify-between gap-3">
        
        <div className="flex flex-col pl-1">
          <span className="font-heading font-extrabold text-xs text-white">
            {config.productTitle}
          </span>
          <span className="text-[10px] font-bold text-[#C76CFF]">
            {config.price} • Acesso Imediato
          </span>
        </div>

        <a
          href={config.kiwifyCheckoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 bg-gradient-to-r from-[#A742FF] to-[#8A2BE2] text-white font-heading font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow-md active:scale-95 transition-transform shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>QUERO O CASH COM IA</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>

      </div>
    </div>
  );
};
