import React from 'react';
import { Target, Bot, ShoppingBag, Video, Share2, DollarSign, ArrowRight, ChevronRight } from 'lucide-react';
import { StepItem, SalesConfig } from '../types';

interface HowItWorksProps {
  config: SalesConfig;
}

export const HowItWorksSection: React.FC<HowItWorksProps> = ({ config }) => {
  const steps: StepItem[] = [
    {
      number: 1,
      title: 'ESCOLHA UM NICHO',
      description: 'Defina o segmento no qual deseja produzir conteúdo.',
      iconName: 'Target',
    },
    {
      number: 2,
      title: 'CRIE SUA MODELO IA',
      description: 'Desenvolva uma influenciadora virtual original.',
      iconName: 'Bot',
    },
    {
      number: 3,
      title: 'ESCOLHA PRODUTOS',
      description: 'Encontre produtos que tenham potencial para gerar bons conteúdos.',
      iconName: 'ShoppingBag',
    },
    {
      number: 4,
      title: 'CRIE IMAGENS E VÍDEOS',
      description: 'Utilize Inteligência Artificial para produzir as cenas.',
      iconName: 'Video',
    },
    {
      number: 5,
      title: 'PUBLIQUE NAS REDES',
      description: 'Distribua o conteúdo em TikTok, Reels e Shorts.',
      iconName: 'Share2',
    },
    {
      number: 6,
      title: 'DIVULGUE COMO AFILIADO',
      description: 'Direcione pessoas interessadas para os produtos que está promovendo.',
      iconName: 'DollarSign',
    },
  ];

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target': return <Target className="w-6 h-6 text-[#C76CFF]" />;
      case 'Bot': return <Bot className="w-6 h-6 text-[#C76CFF]" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-[#C76CFF]" />;
      case 'Video': return <Video className="w-6 h-6 text-[#C76CFF]" />;
      case 'Share2': return <Share2 className="w-6 h-6 text-[#C76CFF]" />;
      case 'DollarSign': return <DollarSign className="w-6 h-6 text-[#C76CFF]" />;
      default: return <Target className="w-6 h-6 text-[#C76CFF]" />;
    }
  };

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-[#050508] border-t border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 px-3.5 py-1.5 rounded-full text-[10px] text-[#A742FF] font-bold tracking-widest uppercase w-fit mb-3">
            MÉTODO EM 6 PASSOS
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            COMO FUNCIONA O MÉTODO <span className="text-[#A742FF]">CASH COM IA</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base">
            Um fluxo sequencial simples e estruturado do zero até a publicação e monetização orgânica.
          </p>
        </div>

        {/* 6 Connected Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative bg-[#090817] rounded-2xl p-6 border border-white/10 hover:border-[#8A2BE2]/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Step Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {renderIcon(step.iconName)}
                  </div>
                  <span className="font-heading font-black text-2xl text-[#8A2BE2] group-hover:text-[#A742FF] transition-colors">
                    0{step.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-heading font-bold text-base text-white mb-2 group-hover:text-[#A742FF] transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connecting Indicator for next step */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex items-center gap-1 mt-6 pt-3 border-t border-white/5 text-[10px] uppercase tracking-wider text-white/40 group-hover:text-[#A742FF] transition-colors">
                  <span>Próxima etapa</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA REPETITION 1 (as requested after "Como funciona") */}
        <div className="mt-14 text-center flex flex-col items-center">
          <a
            href={config.kiwifyCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#8A2BE2] hover:bg-[#A742FF] text-white font-black text-lg rounded-2xl shadow-[0_10px_30px_rgba(138,43,226,0.3)] transform hover:-translate-y-1 transition-all duration-300 text-center"
          >
            <span>QUERO APLICAR ESSE MÉTODO HOJE</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <span className="text-xs text-white/40 mt-2.5 uppercase tracking-widest">
            Acesso imediato • {config.price} • Satisfação garantida
          </span>
        </div>

      </div>
    </section>
  );
};
