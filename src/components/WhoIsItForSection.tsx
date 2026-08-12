import React from 'react';
import { CheckCircle2, UserCheck } from 'lucide-react';

export const WhoIsItForSection: React.FC = () => {
  const checklist = [
    'Está começando no marketing de afiliados',
    'Quer aprender a utilizar Inteligência Artificial',
    'Não deseja aparecer nos vídeos',
    'Quer criar uma influenciadora virtual',
    'Tem dificuldade para produzir conteúdo',
    'Quer divulgar produtos da Shopee, SHEIN, TikTok Shop ou outros programas de afiliados',
    'Procura uma estratégia baseada em conteúdo orgânico',
    'Ainda não possui experiência com criação de conteúdo',
  ];

  return (
    <section className="py-16 md:py-24 bg-[#050508] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-[#C76CFF] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            PÚBLICO-ALVO
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            O CASH COM IA É PARA VOCÊ QUE...
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Se você se identifica com pelo menos um dos pontos abaixo, este método foi feito para o seu momento.
          </p>
        </div>

        {/* Checklist Card Box */}
        <div className="bg-[#090817] rounded-3xl p-6 sm:p-10 border-glow-purple relative overflow-hidden">
          {/* Subtle top icon badge */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 rounded-2xl bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 flex items-center justify-center text-[#C76CFF]">
            <UserCheck className="w-6 h-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {checklist.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl bg-[#050508]/80 border border-[#231842] hover:border-[#A742FF]/50 transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-[#8A2BE2]/20 text-[#C76CFF] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-gray-200 leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
