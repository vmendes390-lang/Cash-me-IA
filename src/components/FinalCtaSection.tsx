import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SalesConfig } from '../types';

interface FinalCtaProps {
  config: SalesConfig;
}

export const FinalCtaSection: React.FC<FinalCtaProps> = ({ config }) => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#050508] via-[#090817] to-[#050508] relative overflow-hidden border-t border-[#231842]">
      {/* Background Neon Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#8A2BE2]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#090817] border border-[#A742FF]/40 text-[#C76CFF] text-xs font-bold uppercase tracking-widest mb-6 glow-purple">
          <Sparkles className="w-4 h-4" />
          <span>SUA HORA É AGORA</span>
        </div>

        {/* Headline */}
        <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight mb-6">
          SUA PRIMEIRA INFLUENCIADORA VIRTUAL PODE COMEÇAR COM <span className="text-gradient-neon">UM PROMPT</span>
        </h2>

        {/* Subtext */}
        <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Aprenda o processo, produza seus primeiros conteúdos e comece a colocar o método em prática.
        </p>

        {/* Big CTA Button */}
        <div className="flex flex-col items-center">
          <a
            href={config.kiwifyCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-[#A742FF] via-[#8A2BE2] to-[#A742FF] hover:from-[#C76CFF] hover:to-[#8A2BE2] text-white font-heading font-black text-lg sm:text-xl rounded-2xl shadow-2xl glow-purple hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group cursor-pointer mb-8"
          >
            <span>QUERO COMEÇAR AGORA</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </a>

          {/* Subtext Branding */}
          <div className="flex flex-col items-center gap-1.5 text-xs text-gray-400">
            <span className="font-heading font-extrabold text-sm text-white tracking-wider">
              {config.productTitle}
            </span>
            <span className="text-[#C76CFF] tracking-widest font-semibold uppercase">
              Inteligência Artificial • Conteúdo • Afiliados
            </span>
            <span className="text-gray-500 font-bold uppercase tracking-widest mt-1">
              {config.brandOwner}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
