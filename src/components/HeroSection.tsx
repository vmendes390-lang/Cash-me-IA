import React from 'react';
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { SalesConfig } from '../types';

// Image generated earlier
import ebookCoverImg from '../assets/images/ebook_cover_mockup_1786545283088.jpg';

interface HeroSectionProps {
  config: SalesConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ config }) => {
  const benefits = [
    'Método para iniciantes',
    'Criação de influenciadora virtual',
    'Conteúdo com Inteligência Artificial',
    'Estratégia para afiliados',
    'Tráfego orgânico',
    'Acesso digital imediato',
  ];

  return (
    <section id="hero" className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-[#050508]">
      {/* Background Neon Spotlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#8A2BE2] rounded-full blur-[140px] opacity-10 animate-pulse pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#8A2BE2] rounded-full blur-[100px] opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Copy & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Tag Badge */}
            <div className="inline-block bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs text-[#A742FF] font-bold tracking-widest uppercase w-fit mb-6">
              {config.productBadge}
            </div>

            {/* Headline */}
            <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[0.98] text-white mb-6">
              CRIE SUA <span className="text-[#A742FF]">INFLUENCIADORA</span> VIRTUAL COM IA
            </h1>

            {/* Subheadline */}
            <p className="text-white/70 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
              {config.subheadline}
            </p>

            {/* Small Benefits Checklist Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mb-8 w-full max-w-xl">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-white/90">
                  <div className="w-4 h-4 rounded-full bg-[#8A2BE2] flex items-center justify-center text-[10px] text-white font-bold shrink-0">
                    ✓
                  </div>
                  <span className="text-sm font-medium text-white/90">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Primary CTA Button */}
            <div className="w-full sm:w-auto flex flex-col items-center sm:items-start gap-3">
              <a
                href={config.kiwifyCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#8A2BE2] hover:bg-[#A742FF] text-white font-black text-lg sm:text-xl rounded-2xl shadow-[0_10px_30px_rgba(138,43,226,0.3)] transform hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <span>QUERO ACESSAR O CASH COM IA</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              {/* Notice below button */}
              <div className="flex items-center gap-2 text-[10px] text-white/40 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A742FF]" />
                <span>🔒 Pagamento seguro via Kiwify • Entrega imediata</span>
              </div>
            </div>

          </div>

          {/* Right Column: Clean Offer/Mockup Card Visual */}
          <div className="lg:col-span-5 flex justify-center items-center relative mt-6 lg:mt-0">
            {/* Background Glow */}
            <div className="absolute w-[350px] h-[350px] bg-[#8A2BE2] rounded-full blur-[100px] opacity-20 animate-pulse pointer-events-none" />
            
            <div className="relative w-full max-w-sm sm:max-w-md bg-gradient-to-br from-[#090817] to-[#1a1a2e] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#8A2BE2] rounded-full blur-[60px] opacity-20" />
              
              <div className="flex flex-col gap-4 mb-4">
                <div className="h-1 w-12 bg-[#8A2BE2] rounded-full" />
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">OFERTA POR TEMPO LIMITADO</h3>
                <p className="text-white/60 text-xs sm:text-sm">Comece hoje sua estrutura de vendas orgânicas com personagens virtuais exclusivos.</p>
              </div>

              {/* Mockup Image Preview */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-white/10 mb-6 bg-[#050508]">
                <img
                  src={ebookCoverImg}
                  alt="3D Mockup Ebook CASH COM IA"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover max-h-[260px] opacity-90"
                />
              </div>

              {/* Price Callout */}
              <div className="flex flex-col gap-1 mb-6">
                <span className="text-white/40 text-xs sm:text-sm line-through">De R$ 97,90</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-medium text-white/80">R$</span>
                  <span className="text-5xl font-black text-[#C76CFF]">{config.priceNumber}</span>
                </div>
                <span className="text-[10px] text-[#A742FF] font-bold tracking-tighter bg-[#8A2BE2]/10 w-fit px-2.5 py-1 rounded-full border border-[#8A2BE2]/20">
                  PAGAMENTO ÚNICO
                </span>
              </div>

              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl backdrop-blur-sm">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold mb-2.5 text-white/60">
                  <span>Conteúdo do Guia</span>
                  <span>100% Digital</span>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-[#8A2BE2] to-[#C76CFF]" />
                  </div>
                  <p className="text-[10px] text-center text-white/40">Suporte via e-mail • Atualizações vitalícias</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
